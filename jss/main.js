var books = [
  {title:"“Be yourself; everyone else is already taken”" , auther:",― Oscar Wilde" },
  {title:" “It's not what happens to you, but how you react to it that matters.”",auther:"--Epictetus" },
  {title:"“You miss 100% of the shots you don't take.”" ,auther:"--Wayne Gretzy" },
  {title:"“The best revenge is massive success.”",auther:"― Mark Twain"},
  {title:"“Resentment is like drinking poison and waiting for your enemies to die.”",auther:"--Frank Sinatra" },
  {title:"“Do not take life too seriously. You will not get out alive.”",auther:"--Nelson Mandela" },
  {title:"“So many books, so little time.”",auther:"--Elbert Hubbard" },
  {title:"“A room without books is like a body without a soul.”",auther:"― Frank Zappa" },
  {title:"“If you tell the truth, you don't have to remember anything.”",auther:"― Marcus Tullius Cicero" },
]
function ShowRandomBook(){
var randomnumber=Math.floor(Math.random()*books.length )
var book =books[randomnumber]
document.getElementById("bookdisplay").innerHTML=book.title +book.auther
console.log(Math.floor(Math.random()))*8;

}
