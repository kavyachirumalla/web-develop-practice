km=float(input("enter distance in km"))
miles=km*0.621371
print("miles:",miles)

kg=float(input("enter weight in kg"))
pounds=kg*2.20462
print("pounds:",pounds)

p=float(input("enter princple amount"))
t=float(input("enter time(in years) "))
r=float(input("enter rate"))
SI=p*t*r/100
print("simple intrest:",SI)

p=float(input("enter loan amount"))
R=float(input("enter intrest rate"))
n=int(input("enter months"))
r=R/12/100
EMI=(p*r*(1+r)**n)/((1+r)**n-1)
print("EMI:",EMI)

weight=float(input("enter weight"))
height=float(input("enter height"))
bmi=weight/(height**2)
print("BMI:",bmi)

s="kavya"
print(s[1])
print(len(s))
print("Hello"+s)
print(s*3)

