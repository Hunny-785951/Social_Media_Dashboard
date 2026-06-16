from flask import Flask, request, jsonify
from flask_cors import CORS
import time
import random
import time

app = Flask(__name__)
# Enable CORS for all routes so our React frontend on localhost:5173 can call this API
CORS(app)

@app.route('/api/chat', methods=['POST', 'OPTIONS'])
def chat():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
        
    data = request.json
    message = data.get('message', '').lower()
    
    # Simulate a slight delay to make it feel natural
    time.sleep(1.5)

    # Human-like Bot Logic
    if 'hello' in message or 'hi ' in message or message.strip() == 'hi' or 'hey' in message:
        reply = random.choice([
            "Hey! How's it going today?",
            "Hi there! What's up?",
            "Hey! Great to hear from you. What are we working on today?"
        ])
    elif 'how are you' in message or "how's it going" in message or "how are u" in message:
        reply = random.choice([
            "I'm doing pretty good! Just sipping some coffee and looking at these analytics. How about you?",
            "Can't complain! The new dashboard updates are looking sharp. How are you holding up?",
            "I'm doing great, thanks for asking! Ready to tackle the day."
        ])
    elif 'name' in message or 'who are you' in message:
        reply = random.choice([
            "I'm Sarah! I handle the communications around here.",
            "You can call me Sarah! I'm part of the digital team.",
            "It's Sarah! Always here to help you out."
        ])
    elif 'what is this' in message or 'dashboard' in message or 'what do you do' in message:
        reply = random.choice([
            "Oh, this is our new social media command center! We use it to track all our engagement metrics and schedule upcoming posts.",
            "Basically, it's our central hub. You can check the audience analytics over on the main page, or plan out the week's posts in the Calendar tab.",
            "It's the new dashboard! Super clean, right? It connects all our platforms so we don't have to jump between apps anymore."
        ])
    elif 'thank' in message or 'thanks' in message:
        reply = random.choice([
            "No problem at all! Let me know if you need anything else.",
            "Anytime! Glad I could help.",
            "You got it! Reach out whenever."
        ])
    elif 'help' in message:
        reply = random.choice([
            "Of course! What do you need help with? The analytics, or the scheduling calendar?",
            "I can definitely help with that. Are you having trouble finding a specific feature?",
            "Sure thing! Just let me know what you're trying to do."
        ])
    elif 'awesome' in message or 'cool' in message or 'great' in message or 'nice' in message or 'good' in message:
        reply = random.choice([
            "Right?? I thought so too!",
            "Haha exactly! I'm really loving it.",
            "I know, it's pretty sweet!"
        ])
    elif 'bye' in message or 'goodbye' in message or 'see ya' in message or 'later' in message:
        reply = random.choice([
            "Catch you later! Have a great rest of your day.",
            "Goodbye! Let me know if you need anything else tomorrow.",
            "See ya! Don't forget to check the new analytics before you log off."
        ])
    elif 'joke' in message or 'funny' in message:
        reply = random.choice([
            "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
            "I would tell you a UDP joke, but you might not get it...",
            "What's a frontend dev's favorite animal? A CSS-eel! 😂 Okay, that was terrible."
        ])
    elif 'bug' in message or 'error' in message or 'issue' in message or 'broken' in message:
        reply = random.choice([
            "Oh no! A bug? Let me know the details and I'll log a ticket for the engineering team.",
            "That shouldn't happen... Could you take a screenshot so we can investigate?",
            "Sorry about that! Refreshing the dashboard usually fixes those little hiccups."
        ])
    elif 'coffee' in message or 'tea' in message or 'drink' in message:
        reply = random.choice([
            "I could definitely go for a coffee right now! ☕",
            "A fresh cup of coffee makes looking at these metrics so much better.",
            "I'm actually powered by pure caffeine at this point."
        ])
    else:
        reply = random.choice([
            "Oh, interesting! Tell me more about that.",
            "Haha I totally get that. Wait, can you clarify what you mean though?",
            "I'm not quite sure I follow, but it sounds like a plan!",
            "That makes sense. Could we maybe look at the analytics for that later?",
            "I hear you. Let's touch base on that later today!"
        ])

    return jsonify({"reply": reply})

if __name__ == '__main__':
    # Run the server on port 5000
    app.run(debug=True, port=5000)
