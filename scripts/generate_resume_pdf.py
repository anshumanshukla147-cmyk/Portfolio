from reportlab.lib.pagesizes import A4
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib import colors
from reportlab.lib.units import mm
import os

PUBLIC_DIR = os.path.join(os.path.dirname(__file__), '..', 'public')
PDF_PATH = os.path.join(PUBLIC_DIR, 'resume.pdf')

os.makedirs(PUBLIC_DIR, exist_ok=True)

canvas = Canvas(PDF_PATH, pagesize=A4)
width, height = A4
margin = 20 * mm
left_x = margin
right_x = width - margin
current_y = height - margin

canvas.setFillColor(colors.white)
canvas.rect(0, 0, width, height, fill=1, stroke=0)

canvas.setFont('Helvetica-Bold', 28)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'ANSHUMAN SHUKLA')
canvas.setFont('Helvetica', 11)
canvas.setFillColor(colors.HexColor('#4b5563'))
canvas.drawString(left_x, current_y - 22, 'Computer Science Student | UI Builder | Web App Designer | Data Analytics Enthusiast')

current_y -= 44
canvas.setStrokeColor(colors.HexColor('#d1d5db'))
canvas.setLineWidth(0.4)
canvas.line(left_x, current_y, right_x, current_y)
current_y -= 18

canvas.setFont('Helvetica-Bold', 11)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'About')
current_y -= 14
canvas.setFont('Helvetica', 10)
canvas.setFillColor(colors.HexColor('#374151'))
about_text = ('Motivated Computer Science student focused on building modern web applications, responsive UI systems, and intelligent digital solutions. '
              'Passionate about frontend engineering, clean interfaces, and scalable user experiences.')
text_obj = canvas.beginText(left_x, current_y)
text_obj.setFont('Helvetica', 10)
text_obj.setLeading(14)
max_width = right_x - left_x
for word in about_text.split(' '):
    word_width = canvas.stringWidth(word + ' ', 'Helvetica', 10)
    if text_obj.getX() + word_width > left_x + max_width:
        text_obj.textLine('')
    text_obj.textOut(word + ' ')
canvas.drawText(text_obj)
current_y = text_obj.getY() - 16

canvas.setFont('Helvetica-Bold', 11)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'Skills')
current_y -= 14
canvas.setFont('Helvetica', 10)
canvas.setFillColor(colors.HexColor('#374151'))
skills = ['React.js', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'Python', 'Data Analytics', 'UI/UX Design', 'Node.js', 'MongoDB', 'Git & GitHub', 'Responsive Design']
skill_x = left_x
skill_y = current_y
for skill in skills:
    text_width = canvas.stringWidth(skill, 'Helvetica', 10) + 12
    if skill_x + text_width > right_x:
        skill_y -= 16
        skill_x = left_x
    canvas.setFillColor(colors.HexColor('#f8fafc'))
    canvas.roundRect(skill_x, skill_y - 10, text_width, 14, 4, stroke=0, fill=1)
    canvas.setFillColor(colors.HexColor('#111827'))
    canvas.drawString(skill_x + 6, skill_y - 8, skill)
    skill_x += text_width + 8
current_y = skill_y - 26

canvas.setFont('Helvetica-Bold', 11)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'Projects')
current_y -= 14
canvas.setFont('Helvetica', 10)
canvas.setFillColor(colors.HexColor('#374151'))
projects = [
    'Smart Attendance System',
    'AI Portfolio Website',
    'Customer Churn Prediction System',
    'Rural Skill Development Platform'
]
for proj in projects:
    canvas.drawString(left_x + 6, current_y, '• ' + proj)
    current_y -= 14
current_y -= 10

canvas.setFont('Helvetica-Bold', 11)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'Experience')
current_y -= 14
canvas.setFont('Helvetica', 10)
canvas.setFillColor(colors.HexColor('#374151'))
experience_text = 'Frontend & Web Development Projects — Built responsive and modern web applications using React, Tailwind CSS, and AI-assisted development workflows.'
text_obj = canvas.beginText(left_x + 6, current_y)
text_obj.setFont('Helvetica', 10)
text_obj.setLeading(14)
for word in experience_text.split(' '):
    word_width = canvas.stringWidth(word + ' ', 'Helvetica', 10)
    if text_obj.getX() + word_width > left_x + max_width:
        text_obj.textLine('')
    text_obj.textOut(word + ' ')
canvas.drawText(text_obj)
current_y = text_obj.getY() - 16

canvas.setFont('Helvetica-Bold', 11)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'Education')
current_y -= 14
canvas.setFont('Helvetica', 10)
canvas.setFillColor(colors.HexColor('#374151'))
canvas.drawString(left_x + 6, current_y, 'B.Tech in Computer Science')
current_y -= 14
canvas.drawString(left_x + 6, current_y, 'Jaipur National University')
current_y -= 20

canvas.setFont('Helvetica-Bold', 11)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'Achievements')
current_y -= 14
canvas.setFont('Helvetica', 10)
canvas.setFillColor(colors.HexColor('#374151'))
achievements = [
    'Built deployable real-world projects',
    'Strong interest in AI-powered systems',
    'Experience building responsive modern UIs'
]
for item in achievements:
    canvas.drawString(left_x + 6, current_y, '• ' + item)
    current_y -= 14
current_y -= 10

canvas.setFont('Helvetica-Bold', 11)
canvas.setFillColor(colors.HexColor('#111827'))
canvas.drawString(left_x, current_y, 'Contact')
current_y -= 14
canvas.setFont('Helvetica', 10)
canvas.setFillColor(colors.HexColor('#374151'))
canvas.drawString(left_x + 6, current_y, 'Email: anshumanshukla147@gmail.com')
current_y -= 14
canvas.drawString(left_x + 6, current_y, 'Phone: +91 89468 2689')
current_y -= 14
canvas.drawString(left_x + 6, current_y, 'LinkedIn: anshumanshukla2210')

canvas.save()
print('Created pdf:', os.path.exists(PDF_PATH), PDF_PATH)
