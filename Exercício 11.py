#tendo como dados de entrada a altura de uma pessoa, contrua um algorítimo que calcule seu peso ideal, usando a seguinte fórmula: (72.7 * altura) - 58. (IMC)

altura = int(input("Digite sua altura em centímetros: ")) / 100

peso_ideal = (72.7 * altura) - 58

print(f"Seu peso ideal é: {peso_ideal:.0f} kg")