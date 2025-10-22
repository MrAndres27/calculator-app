from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import Column, Integer, String, Float, desc
from sqlalchemy.orm import Session
from db import Base, engine, get_db
import re

app = FastAPI(title="API Calculadora")

# --- CORS ---
origins = [
    "http://localhost:4200",  # tu frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      
    allow_credentials=True,
    allow_methods=["*"],        
    allow_headers=["*"],
)

# --- Modelo ---
class Historial(Base):
    __tablename__ = "historial"
    id = Column(Integer, primary_key=True, index=True)
    expresion = Column(String(255), nullable=False)
    resultado = Column(Float, nullable=False)

# Crear tablas
Base.metadata.create_all(bind=engine)

# --- Rutas ---
@app.get("/")
def root():
    return {"message": "✅ API de Calculadora con FastAPI funcionando en puerto 3800"}

@app.post("/calculate")
def calculate(data: dict, db: Session = Depends(get_db)):
    expression = data.get("expression")
    if not expression or not isinstance(expression, str):
        raise HTTPException(status_code=400, detail="Expresión no válida")

    safe_expr = re.sub(r"[^0-9+\-*/().]", "", expression)
    try:
        result = eval(safe_expr)
    except Exception:
        raise HTTPException(status_code=400, detail="Error al procesar la expresión")

    if not isinstance(result, (int, float)) or result == float("inf"):
        raise HTTPException(status_code=400, detail="Resultado no válido")

    nuevo = Historial(expresion=safe_expr, resultado=result)
    db.add(nuevo)
    db.commit()

    registros_total = db.query(Historial).order_by(Historial.id).all()
    if len(registros_total) > 10:
        for h in registros_total[: len(registros_total) - 10]:
            db.delete(h)
        db.commit()

    return {"result": result}

@app.get("/history")
def history(db: Session = Depends(get_db)):
    registros = db.query(Historial).order_by(desc(Historial.id)).limit(10).all()
    return [
        {"id": r.id, "expresion": r.expresion, "resultado": r.resultado}
        for r in registros
    ]

