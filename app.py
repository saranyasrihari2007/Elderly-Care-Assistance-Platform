
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/login")
def login():
    return render_template("login.html")


@app.route("/register")
def register():
    return render_template("register.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/appointments")
def appointments():
    return render_template("appointments.html")


@app.route("/medicine-reminders")
def medicine_reminders():
    return render_template("medicine_reminders.html")


@app.route("/emergency")
def emergency():
    return render_template("emergency.html")


if __name__ == "__main__":
    app.run(debug=True)
