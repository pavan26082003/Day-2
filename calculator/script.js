


let expression=''

function press(value){

    expression+=value;
    document.getElementById('display').value=expression;
}



function equals(){

    result=eval(expression)
    document.getElementById('display').value=result;



}





function clearDisplay() {
  expression = '';
  document.getElementById('display').value = '';
}