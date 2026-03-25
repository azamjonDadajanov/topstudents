import json
from channels.generic.websocket import AsyncWebsocketConsumer
from .views import get_top_students_data

class TopStudentsConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.group_name = 'top_students'

        # Join room group
        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

        from asgiref.sync import sync_to_async
        
        # Send initial data
        students = await sync_to_async(get_top_students_data)()
        await self.send(text_data=json.dumps({
            'type': 'top_students',
            'students': students
        }))

    async def disconnect(self, close_code):
        # Leave room group
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )

    # Receive message from room group
    async def top_students_update(self, event):
        students = event['students']

        # Send message to WebSocket
        await self.send(text_data=json.dumps({
            'type': 'top_students',
            'students': students
        }))
