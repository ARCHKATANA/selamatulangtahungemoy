from flask import Flask, render_template, jsonify
import random
import datetime

app = Flask(__name__)

# ===============================
#   AUTO LOVE MESSAGE GENERATOR
# ===============================
love_messages = [
    "Aku mencintaimu lebih dari yang bisa aku ucapkan ❤️",
    "Kamu selalu menjadi alasanku tersenyum setiap hari 💕",
    "Semesta terasa lebih indah sejak kamu hadir ✨",
    "Kamu adalah rumahku, tempat paling nyaman untuk kembali 💖",
    "Terima kasih sudah lahir ke dunia dan membuatku bahagia ❤️"
]

@app.route('/api/love-message')
def random_love_message():
    return jsonify({"message": random.choice(love_messages)})


# ===============================
#   KELopak BUNGA RANDOM
# ===============================
@app.route('/api/petals')
def petals():
    petals = [{
        "x": random.randint(0, 100),
        "delay": random.uniform(0, 4),
        "speed": random.uniform(6, 13),
        "size": random.uniform(0.6, 1.3)
    } for _ in range(40)]
    
    return jsonify({"petals": petals})


# ===============================
#   API FIREWORKS RANDOM
# ===============================
@app.route('/api/fireworks')
def fireworks():
    fw = {
        "x": random.randint(10, 90),
        "y": random.randint(10, 60),
        "power": random.uniform(0.6, 1.3)
    }
    return jsonify(fw)


# ===============================
#   MAIN PAGE
# ===============================
@app.route('/')
def home():
    today = datetime.datetime.now().strftime("%d %B %Y")
    return render_template("index.html", today=today)


if __name__ == '__main__':
    app.run(debug=True)


from flask import jsonify
import random

love_messages = [
    "Kamu adalah alasan senyumku setiap hari ❤️",
    "Aku mencintaimu lebih dari kata-kata bisa menjelaskan 💕"
]

@app.route('/api/love-message')
def random_love_message():
    return jsonify({"message": random.choice(love_messages)})