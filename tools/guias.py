"""Genera los materiales locales. Requiere reportlab y pypdfium2."""
from pathlib import Path
from math import sin,cos,pi
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.pagesizes import A4
import pypdfium2 as pdfium
from io import BytesIO

out=Path(__file__).resolve().parents[1]/'public'/'guias-pdf'
out.mkdir(exist_ok=True)
guides=[
 ('Priorizar',30,'Elige qué automatizar','Aprende a distinguir una regla exacta de una tarea de interpretación.',
 ['Entrada','Decisión','Revisión','Salida'],
 [('Observa una tarea','Anota qué la inicia, qué dato recibe y quién usa el resultado. Trabaja con una copia ficticia que puedas desechar.'),
 ('Escoge el mecanismo','Si el resultado siempre sigue la misma regla, usa una fórmula. Si hay que resumir texto, prueba IA. Deja las autorizaciones en manos de una persona.'),
 ('Ensaya dos situaciones','Prueba una entrada normal y otra sin fecha. Conserva el original al lado de la salida para comparar. La IA debe señalar lo que falta.')],
 'De notas a tareas','«Ana revisa el informe. Luis lo envía el viernes». Pide una tabla con tarea, responsable y fecha. La fecha de Ana queda pendiente. No la copies de la tarea de Luis.',
 '¿Puedes explicar qué decide la herramienta y qué revisas tú?','cursos/reuniones'),
 ('Diseñar',70,'Dibuja tu primer piloto','Define un experimento pequeño que otra persona pueda repetir.',
 ['Solicitud','Reglas','Borrador','Aprobación'],
 [('Delimita la prueba','Elige una sola salida, por ejemplo un certificado. Escribe qué campos son obligatorios y cómo se reconoce una solicitud incompleta.'),
 ('Separa las rutas','Si hay nombre, curso y fecha, la plantilla prepara un borrador. Si falta cualquier dato, el registro va a una lista de revisión. Evita el envío automático.'),
 ('Prueba con el responsable','Usa tres registros ficticios. Deja uno sin fecha y repite otro. Pide a la persona que emite los certificados que revise las alertas y el resultado.')],
 'Un ensayo con tres filas','C01 viene completo. C02 no tiene fecha. El segundo C01 parece repetido. Espera un borrador y dos alertas. Si el flujo crea tres certificados, corrige la regla antes de continuar.',
 '¿Quién autoriza la salida y cómo detiene un envío incorrecto?','casos/eureka'),
 ('Construir',120,'Conecta datos y reglas','Haz que una hoja de cálculo detecte repeticiones sin borrar información.',
 ['Códigos','Limpieza','Conteo','Excepciones'],
 [('Prepara la hoja','En A2:A5 escribe A17, B09, A17 y C04. Conserva esa columna. En B2 escribe =MAYUSC(ESPACIOS(A2)) y arrastra hasta B5 para normalizar los códigos.'),
 ('Cuenta coincidencias','Escribe =CONTAR.SI($B$2:$B$5;B2) en C2 y arrastra hasta C5. Si tu Excel usa coma para separar argumentos, sustituye el punto y coma por una coma.'),
 ('Entrega excepciones','Filtra la columna C por valores mayores que uno. Compara importe y fecha con el registro de origen. Dos códigos iguales indican una posible repetición.')],
 'Resultado de control','La columna C debe mostrar 2, 1, 2 y 1. Cambia el segundo A17 por D10. Al recalcular, las cuatro filas deben mostrar 1. Si falla, revisa el rango fijo y las referencias.',
 '¿Se conservan las filas originales al cambiar un código?','cursos/excel'),
 ('Medir',180,'Mide sin duplicar el ahorro','Compara tiempo y calidad con lotes equivalentes.',
 ['Tiempo base','Piloto','Control','Decisión'],
 [('Toma una línea de base','Cronometra tres lotes similares. Anota el tamaño, los minutos de trabajo y las correcciones. Usa la mediana para evitar que un día atípico domine el cálculo.'),
 ('Incluye la revisión','Repite con la nueva herramienta. Suma preparación, ejecución y revisión. Cuenta también los errores que pasaron inadvertidos hasta el final.'),
 ('Separa medición y proyección','Resta el tiempo del piloto al tiempo base. Multiplica por la frecuencia real para estimar capacidad. Señala aparte los usos futuros. No sumes escenarios superpuestos.')],
 'Ejemplo ficticio','Un informe tarda 60 minutos. El piloto requiere 15 minutos de preparación y 5 de revisión. La diferencia es de 40 minutos. En seis informes equivaldría a cuatro horas, si se mantiene la calidad.',
 '¿Comparaste el mismo volumen de trabajo y la misma calidad?','guias/calcular-retorno'),
 ('AI Champion',250,'Lleva el flujo a tu equipo','Documenta quién controla cada parte y cómo volver al proceso anterior.',
 ['Captura','Validación','Aprobación','Seguimiento'],
 [('Define el contrato de datos','Indica qué entra, qué formato esperas y dónde queda el resultado. Asigna responsables para corregir datos, aprobar la salida y mantener las reglas.'),
 ('Prepara una salida segura','Envía los casos dudosos a revisión. Conserva el original y registra la decisión. Si suben los errores, detén el piloto y vuelve al proceso manual.'),
 ('Transfiere el método','Entrega un ejemplo correcto y otro con error a un compañero. Pídele que los procese sin tu ayuda. Anota las dudas y actualiza las instrucciones antes de ampliar el uso.')],
 'Un robot para notas ficticias','En una escala de 0 a 10, las notas 8 y 9 pasan a revisión docente. El 12 y la celda vacía se apartan. Solo una persona autorizada confirma el lote. Este ejercicio no usa datos de estudiantes.',
 '¿Puede otra persona explicar, ejecutar y detener el proceso?','ai-champions')
]
W,H=A4
def text(c,x,y,s,size=12,font='Helvetica',limit=509,gray=0):
    c.setFillGray(gray);c.setFont(font,size)
    for row in simpleSplit(s,font,size,limit):
        c.drawString(x,y,row);y-=size*1.34
    return y
def guide(n,g):
    level,xp,title,sub,nodes,steps,case,body,check,slug=g
    c=Canvas(str(out/f'Guia-AB-{n}.pdf'),pagesize=A4,invariant=1)
    c.setTitle(title+' | Andrés Barriga');c.setAuthor('Andrés Barriga · Ruta de práctica')
    text(c,42,794,'AB   /   ANDRÉS BARRIGA',11,'Helvetica-Bold')
    text(c,394,794,f'GUÍA  0{n-1}  /  05      {xp} XP',10,'Helvetica-Bold')
    c.line(42,780,W-42,780)
    text(c,42,732,title,32,'Helvetica-Bold')
    text(c,42,703,sub,13,gray=.22)
    c.setFillGray(.07);c.rect(42,587,W-84,82,fill=1,stroke=0)
    for i,node in enumerate(nodes):
        x=61+i*124
        text(c,x,641,f'0{i+1}',10,'Helvetica',gray=.75)
        text(c,x,611,node,12,'Helvetica-Bold',gray=1)
        if i!=3:
            c.setStrokeGray(1);c.line(x+83,639,x+107,639)
            for sign in [-1,1]:c.line(x+102,639+sign*4,x+107,639)
    for i,(k,v) in enumerate(steps):
        y=548-94*i
        text(c,42,y,f'0{i+1}',16,'Helvetica-Bold',gray=.45)
        text(c,86,y,k,16,'Helvetica-Bold')
        end=text(c,86,y-21,v,11.5,limit=463,gray=.18)
        assert end>y-88,(n,i,end)
    c.setFillGray(.94);c.rect(42,145,511,119,stroke=0,fill=1)
    text(c,59,235,case,15,'Helvetica-Bold')
    assert text(c,59,213,body,11.5,limit=470)>150
    text(c,42,114,check,13,'Helvetica-Bold')
    c.setStrokeGray(.2);c.line(42,83,553,83)
    url='https://barriga-ia.vercel.app/'+slug
    text(c,42,59,'Seguir practicando',11,'Helvetica-Bold')
    text(c,42,41,url,10)
    c.linkURL(url,(42,32,410,72),relative=0)
    text(c,434,47,'NIVEL 0'+str(n)+' / 06',10,'Helvetica-Bold')
    c.showPage();c.save()
def badge(n,g):
    level,xp=g[:2]
    f=BytesIO();c=Canvas(f,pagesize=(600,600),invariant=1)
    c.setFillGray(.055);c.rect(0,0,600,600,fill=1,stroke=0)
    c.setFillGray(1);c.setStrokeGray(.65)
    c.setFont('Helvetica-Bold',16);c.drawString(36,550,'AB    /    Andrés Barriga')
    c.setFont('Helvetica',13);c.drawRightString(564,550,'IA APLICADA    /    ECUADOR')
    c.line(36,533,564,533)
    c.saveState();c.translate(300,333)
    c.setLineWidth(.8)
    for i in range(90):
        c.rotate(4)
        c.setStrokeGray(.65+.34*cos(i*pi/45*n))
        c.ellipse(-175,-74-n*4,175,74+n*4)
    c.setFillGray(1);c.circle(0,0,84,fill=1,stroke=0)
    c.setFillGray(0);c.setFont('Helvetica-Bold',72);c.drawCentredString(0,-18,f'0{n}')
    c.setFont('Helvetica-Bold',12);c.drawCentredString(0,-42,'N I V E L')
    c.restoreState()
    c.setFont('Helvetica-Bold',42);c.drawCentredString(300,102,level)
    c.setFont('Helvetica',17);c.drawCentredString(300,70,f'{xp} XP alcanzados en la ruta AI Champion')
    c.setFont('Helvetica',12);c.drawCentredString(300,30,'Insignia de práctica    /    barriga-ia.vercel.app')
    c.showPage();c.save()
    pdf=pdfium.PdfDocument(f.getvalue());pdf[0].render(scale=2).to_pil().save(out/f'Insignia-AB-{n}.png')
if __name__=='__main__':
    for n,g in enumerate(guides,2):
        guide(n,g);badge(n,g)

