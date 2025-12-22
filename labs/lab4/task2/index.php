<?php
$num1 = 23;
$num2 = 25;
$sum = $num1 + $num2;
echo $num1 ." + " .$num2 ." = ".$sum;
if($sum%2==0){
    echo "<p>"."четное число!"."</p>";
}
else{
    echo "<p>"."нечетное число!"."</p>";
}