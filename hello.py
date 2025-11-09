#!/usr/bin/env python3
"""
Script rápido - Gerador de mensagem motivacional
"""

import random
from datetime import datetime

mensagens = [
    "Você é incrível! 🚀",
    "Hoje é um ótimo dia para conquistar seus objetivos!",
    "Continue assim, você está no caminho certo!",
    "Acredite em você mesmo!",
    "Cada pequeno passo conta!"
]

def main():
    print("=" * 50)
    print(f"Data: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}")
    print("=" * 50)
    print(f"\n{random.choice(mensagens)}\n")
    print("=" * 50)

if __name__ == "__main__":
    main()
