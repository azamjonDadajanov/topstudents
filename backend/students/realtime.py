import asyncio
import contextlib
import json
import uuid

from .views import get_top_students_data


class TopStudentsBroadcaster:
    def __init__(self):
        self.connections = {}
        self.loop = None

    async def connect(self):
        queue = asyncio.Queue()
        connection_id = str(uuid.uuid4())
        self.connections[connection_id] = queue
        self.loop = asyncio.get_running_loop()
        return connection_id, queue

    async def disconnect(self, connection_id):
        self.connections.pop(connection_id, None)

    async def send_snapshot(self, queue):
        await queue.put({
            'type': 'top_students',
            'students': get_top_students_data(),
        })

    async def broadcast(self):
        payload = {
            'type': 'top_students',
            'students': get_top_students_data(),
        }
        for queue in list(self.connections.values()):
            await queue.put(payload)

    def broadcast_from_sync(self):
        if not self.loop or not self.connections:
            return
        future = asyncio.run_coroutine_threadsafe(self.broadcast(), self.loop)
        with contextlib.suppress(Exception):
            future.result(timeout=5)


broadcaster = TopStudentsBroadcaster()


async def top_students_websocket_app(scope, receive, send):
    if scope['type'] != 'websocket':
        raise ValueError('This ASGI app only handles websocket connections.')

    await send({'type': 'websocket.accept'})
    connection_id, queue = await broadcaster.connect()
    await broadcaster.send_snapshot(queue)

    async def receive_loop():
        while True:
            message = await receive()
            if message['type'] == 'websocket.disconnect':
                break

    receive_task = asyncio.create_task(receive_loop())

    try:
        while True:
            queue_task = asyncio.create_task(queue.get())
            done, pending = await asyncio.wait(
                {receive_task, queue_task},
                return_when=asyncio.FIRST_COMPLETED,
            )

            if receive_task in done:
                queue_task.cancel()
                with contextlib.suppress(asyncio.CancelledError):
                    await queue_task
                break

            payload = queue_task.result()
            await send({
                'type': 'websocket.send',
                'text': json.dumps(payload),
            })
    finally:
        receive_task.cancel()
        with contextlib.suppress(asyncio.CancelledError):
            await receive_task
        await broadcaster.disconnect(connection_id)
