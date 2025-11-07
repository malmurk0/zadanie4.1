

/*
Poprawnie zadziała kod B
Koda A nie zdaziała z powodu że << console.log("Po pętli for, i = " + i); >>
jest zapisana w złym miejscu powinno być t zapsane w pętli albo " i " mogło się wyświetlić
Po pętli while j będzie równe 3
Aby kod A nie miał błędu należy zapisać to w taki sposób:
for (let i = 0; i < 3; i++) {

 console.log(i);
console.log("Po pętli for, i = " + i);


Aby zmienna J nie była dostępna dla pętli można to zapisać w taki sposób:
let z = 0;

while (j < 3) {

    console.log(j);

    j++;

}

console.log("Po pętli while, j = " + j);



}





 */