from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/quiz")
def quiz():
    return render_template("quiz.html")

@app.route("/letter")
def letter():
    return render_template("letter.html")

@app.route("/memories")
def memories():
    return render_template("memories.html")

@app.route("/final")
def final():
    return render_template("final.html")

# 👇 THIS MUST EXIST
@app.route("/forever")
def forever():
    return render_template("forever.html")

if __name__ == "__main__":
    app.run(debug=True)