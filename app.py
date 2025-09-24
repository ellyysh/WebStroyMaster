import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, request, jsonify, render_template
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import requests 

from flask import Flask, render_template, request, redirect, url_for


app = Flask(__name__)
@app.route('/')
def info():
    return render_template('index.html')


app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///applications.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False


TELEGRAM_BOT_TOKEN = '8408356241:AAEway_TUDVpgkU8IKPLW0M3PeKWhAljwCo' 
TELEGRAM_CHAT_ID = '-4987417848'  

db = SQLAlchemy(app)


class Application(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    email = db.Column(db.String(100))
    message = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)


def send_telegram_message(text):
    """Отправляет сообщение в Telegram чат"""
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = {
        'chat_id': TELEGRAM_CHAT_ID,
        'text': text,
        'parse_mode': 'HTML'
    }
    try:
        
        response = requests.post(url, data=payload)
       
        return response.json()
    except Exception as e:
        
        return None


with app.app_context():
    db.create_all()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit_form', methods=['POST'])
def submit_form():
   
    name = request.form.get('name')
    phone = request.form.get('phone')
    email = request.form.get('email')
    message = request.form.get('message')
    
   
  
    
    
    new_application = Application(
        name=name, 
        phone=phone, 
        email=email, 
        message=message
    )
    
    try:
        db.session.add(new_application)
        db.session.commit()
       
        telegram_text = f"""
        🚀 <b>Новая заявка #{new_application.id}</b>

        👤 <b>Имя:</b> {name}
        📞 <b>Телефон:</b> {phone}
        📧 <b>Email:</b> {email if email else 'Не указан'}
        📝 <b>Сообщение:</b> {message if message else '—'}
        
        ⏰ <b>Время:</b> {new_application.created_at.strftime('%d.%m.%Y %H:%M')}
        """
        
       
        telegram_response = send_telegram_message(telegram_text)
      
        
        return jsonify({'success': True, 'message': 'Спасибо! Ваша заявка отправлена.'})
    
    except Exception as e:
        db.session.rollback()
       
        return jsonify({'success': False, 'message': 'Произошла ошибка. Попробуйте еще раз.'}), 500

if __name__ == '__main__':
    app.run(debug=True)
