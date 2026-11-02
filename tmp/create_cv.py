import json, os, re
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, PageBreak

with open('tmp/cv_data.json', encoding='utf-8') as f:
    data = json.load(f)
os.makedirs('output/pdf', exist_ok=True)
doc = SimpleDocTemplate('output/pdf/jeremiah_manalang_cv.pdf', pagesize=(612, 792), leftMargin=43, rightMargin=43, topMargin=38, bottomMargin=38)
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=19, leading=22, alignment=TA_CENTER, spaceAfter=5),
    'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=9, leading=12, alignment=TA_CENTER),
    'heading': ParagraphStyle('heading', fontName='Helvetica-Bold', fontSize=10.5, leading=14, spaceBefore=12, spaceAfter=3),
    'bold': ParagraphStyle('bold', fontName='Helvetica-Bold', fontSize=9.5, leading=12),
    'right': ParagraphStyle('right', fontName='Helvetica', fontSize=9, leading=12, alignment=TA_RIGHT),
    'italic': ParagraphStyle('italic', fontName='Helvetica-Oblique', fontSize=9, leading=12),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9, leading=12),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=9, leading=12, leftIndent=13, firstLineIndent=-9, spaceAfter=2),
}
def clean(s):
    return escape(str(s).replace('–', '-').replace('—', '-').replace('’', "'").replace('·', '|').replace('**', ''))
def para(s, style): return Paragraph(clean(s), styles[style])
story = []
def heading(text):
    t = Table([[para(text.upper(), 'heading')]], colWidths=[526])
    t.keepWithNext = True
    t.setStyle(TableStyle([('LINEBELOW',(0,0),(-1,-1),0.6,colors.black),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),2)]))
    story.append(t)
def entry(title, period, subtitle='', details=None):
    header = Table([[para(title, 'bold'), para(period, 'right')]], colWidths=[370,156])
    header.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),0)]))
    content = [header]
    if subtitle: content.append(para(subtitle, 'italic'))
    for detail in details or []: content.append(Paragraph('&#8226; ' + clean(detail), styles['bullet']))
    content.append(Spacer(1, 6))
    story.append(KeepTogether(content))
profile=data['profile']
story.extend([para('JEREMIAH L. MANALANG', 'name'), para('Manila, Philippines | ' + profile['email'], 'contact'), para('linkedin.com/in/jeremiah-manalang | github.com/theJeremiahManalang', 'contact'), Spacer(1,4)])
heading('Professional experience')
for x in data['experience']: entry(x['company'],x['period'],x['role']+' | '+x['location'],x['bullets'])
heading('Education')
for x in data['education']: entry(x['degree'],x['period'],x['school']+' | '+x['location'],[x['honor']]+x['bullets'])
story.append(PageBreak())
heading('Project experience')
for x in data['projects']: entry(x['title'],x['period'],x['company']+' | '+', '.join(x['stack']),x['contributions'])
heading('Leadership experience')
for x in data['leadershipExperience']: entry(x['organization'],x['period'],x['role'],x['bullets'])
heading('Certifications')
for x in data['certifications']: entry(x['title'],x['period'],x['issuer'])
heading('Awards')
for x in data['awards']: entry(x['title'],x['period'],x['fullcompany'],x['description'])
heading('Tech stack')
for category, items in data['techStack'].items(): story.append(Paragraph('<b>'+clean(category)+':</b> '+clean(', '.join(items)),styles['bullet']))
def footer(canvas, document):
    canvas.setFont('Helvetica',8)
    canvas.drawRightString(569, 22, str(document.page))
doc.build(story, onFirstPage=footer, onLaterPages=footer)
