I JavaScript använder jag OOP genom en klass som används för varje Tamagotchi som skapas. 
Klassen har en konstruktor och metoder för aktiviteter. Den innehåller egenskaperna namn, typ, energy, fullness och happiness. Alla värden startar på 50 och begränsas mellan 0–100 med en metod som körs efter varje aktivitet. 

Användaren kan skapa en Tamagotchi via ett formulär där namn och typ väljs. Jag använder ett externt API för att slumpa fram namn med fetch och async/await. Om API:t inte svarar hanteras felet genom ett meddelande i aktivitetsloggen. 

När en Tamagotchi skapas sparas den i en array, så att flera Tamagotchis kan hanteras samtidigt, och renderas på sidan med bild, progressbars och knappar. Varje Tamagotchi kan utföra aktiviteterna nap, play och eat som ändrar statsen och uppdaterar gränssnittet. 

Jag använder event delegation för att hantera klick på knapparna. Varje knapp har ett data-index så att jag kan hitta rätt Tamagotchi i arrayen och köra rätt metod. Detta gör också att nya Tamagotchis fungerar automatiskt utan att behöva lägga till fler event listeners. Alla aktiviteter, inklusive adoption och slumpade namn, loggas så att användaren kan se historiken.