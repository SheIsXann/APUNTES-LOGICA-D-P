
let numeroSecreto = Math.floor(Math.random()*10)+1;
let numeroUsuario = 0;
let intentos = 2;
let maximoIntentos = 5;
//Una variable es como un espacio en la memoria del computador donde puedes guardar un valor número, un texto o cualquier otro tipo de dato
//tipos de variables Const, let, var
//CAMELCASE sirve para identificar las variables
//Para guardar numeros no es necesario las comillas o al usar las variables que guardan informacion
//Para guardar letras o palabras si es necesario
//Los parametros son los que van dentro del parentesis
//El punto y coma es una buena practica ;
//el signo igual = es una asignacion de variables

while (numeroUsuario != numeroSecreto) { //INICIA BUBLE y no se sale hasta que la condicion se cumpla
    //while sirve para formar bucles y que no termine el juego 

    /*Las parentesis sirvem para agrupar expresiones: Como vimos en el ejemplo del operador ternario,
    los paréntesis se utilizan para agrupar expresiones y controlar el orden en que se evalúan.*/

    /*!=   Diferente	A != B	Verdadero si A no es igual a B  o sea que no es igual*/

    /*En este caso no se usa ; porque no se esta terminando la declaración o sentencia.
    Esto incluye asignaciones de variables, llamadas a funciones, declaraciones de funciones, etc.*/

    //se abren corchetes para generar bloque de codigo {}
    
    /*OPERADORES DE COMPARACION:
    ==	Igual	A == B	Verdadero si A es igual a B
    !=	Diferente	A != B	Verdadero si A no es igual a B
    <	Menor que	A < B	Verdadero si A es menor que B
    >	Mayor que	A > B	Verdadero si A es mayor que B
    <=	Menor o igual	A <= B	Verdadero si A es menor o igual a B
    >=	Mayor o igual	A >= B	Verdadero si A es mayor o igual a B*/
    
    numeroUsuario = prompt("Me indicas un numero por favor");
    /*prompt es  un herramienta que nos sirve para interactuar con el usuario, ejeplo, una caja de texto*/ 
    
    /* el prompt es necesario porque permite que el usuario participe activamente en el juego al ingresar su número.
    Sin el prompt, el juego no podría obtener la información del usuario y,
    por lo tanto, no podría determinar si el usuario adivinó o no el número secreto.*/
             
    console.log(numeroUsuario);
    /*console.log es un espacio de almacenamiento en el navegador sirve para que almacene la informacion sobre 
    la variable que necesitamos que guarde informacion*/

    /*El console.log es una función muy importante en lenguajes de programación,
    especialmente cuando se trabaja con JavaScript.
    Su función principal es imprimir mensajes en la consola del entorno de desarrollo, 
    lo que permite probar información relevante durante la ejecución de un programa.*/
    
    /*La consola está integrada en las herramientas de desarrollo de tu navegador web.
    Puedes acceder a ella generalmente presionando la tecla F12
    o haciendo clic derecho en la página y seleccionando "Inspeccionar" y luego buscando la pestaña "Consola"*/
    
    /*Las parentesis las usamos para definir y llamar funciones: Los paréntesis son esenciales para definir y llamar funciones en JavaScript.*/

    

    if (numeroUsuario == numeroSecreto) {
        //if es una comparacion o condicion del SI

        /*Las parentesis sirvem para agrupar expresiones: Como vimos en el ejemplo del operador ternario,
        los paréntesis se utilizan para agrupar expresiones y controlar el orden en que se evalúan.*/

        /*el doble == es de igual a*/

        /*las llaves {} nos sirven para hacer bloques de codigo*/

        //alert(`acertaste el numero es ${numeroSecreto}`); 
        /*alerta que saldra si acertaste el numero*/

        /* Se puede modificar este codigo para simplificarlo:*/

        alert(`Acertaste el numero es: ${numeroUsuario} Lo hiciste en ${intentos} ${intentos >1 ? 'vez': 'veces'}`); /* alerta usando templale strings 
        y operador ternario para agregar palabras veces o vez dependiendo los intentos*/

        /* templates strings
        se usan comillas inversas `` para ingresar una variable 
        ${variable} estas son templates strings 
        sirven para convinar valores nominales con variables
        las template strings permiten la interpolación,
        es decir, la capacidad de insertar expresiones, tambien se puede usar codigo javascript*/

        /*Se puede usar el OPERADOR TERNARIO, para ingresar variables de forma simplificada, no siempre es conveniente para todos ejemplo: 
        se implementa el codigo JavaScript ${intentos >1 ? 'vez': 'veces'} tambien  ${intentos ==1 ? 'vez': 'veces'}
        el signo de interrogacion ? se convierte en if y los dos puntos en el else :*/

        
    } /*terminacion de bloque de codigo if si es == */ else { /*de INICIA lo contrario !=*/

         if(numeroUsuario > numeroSecreto) { /*Inicia bloque de codigo if si es mayor el numero ingresado (nuermoUsuario)*/ 
            /*si el numero de usuario es menor que el numero secreto*/
            alert(`el numero es menor a ${numeroUsuario}`); /* mensaje que mostrara*/ 

        } /*terminacion de if*/ else { /*de lo contrario*/
            /*si el numero del usuario es mayor que el numero secreto*/
            alert (`el numero es mayor a ${numeroUsuario}`); /*mesaje que mostrara*/
        } /*terminacion de else/de lo contrario*/
        /*intentos = intentos + 1;*/
        /*se puede usar pero se puede mejorar a intentos++:*/
        intentos++; /* intentos se incrementan*/

        /*palabrasVeces = 'veces';*/ /*cambiar la palabra dependiendo de*/ 
        if(intentos > maximoIntentos) {/*Numero de intentos que puede llegar a tener el usuario*/
        alert(`llegaste al maximo de los intentos ${maximoIntentos}`)
        break; /*Puerta de escape del bucle antes de que se cumpla la condicion original, en este caso, se usa para que la persona 
        no se quede adivinando infinitamente, o sea la condicion de mas intentos*/ /*romper el ciclo*/
        } /*terminacion del bloque de codigo de lo contrario */

    } /* TERMINACION DE ELSE !=*/

    } //TERMINA BUBLE while

