// let num1 = 5;
// let num2 = 10;
// if(num2 > num1)
// {
// console.log('hello man')
// }

let role = prompt( 'what is your role ?')
if( role == 'moderator')
{
    document.write('create ','delete ','update')
}
else if(role == 'admin')
    {
    document.write('create ','delete ')
}
else {
    document.write ('hello user')
}
