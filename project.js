
let categories = {
    philosophy : [
        {title:"Meditations" , author: "Marcus Aurelius" , cover:"meditations.jfif" , link:"https://www.ebay.com/itm/406096611548"} ,
        {title:"Beyond Good and Evil" , author:"Friedrich Nietzsche", cover:"beyond.webp" , link:"https://www.ebay.com/itm/398126351289"} ,
        {title: "The Art of War" , author: "Sun Tzu", cover:"war.webp", link:"https://www.ebay.com/itm/276428300702"} ,
        {title:"Sophie's World", author:"Jostein Gaarder", cover:"sophie.webp", link:"https://www.ebay.com/itm/366551310730"}
    ] ,
    history : [
        {title:"Sapiens" , author: "Yuval Noah Harari" , cover:"sapiens.png",link:"https://www.ebay.com/itm/317008887582"} ,
        {title:"Guns, Germs, and Steel" , author:"Jared Diamond", cover:"guns.jpg", link:"https://www.ebay.com/p/127361392"} ,
        {title: "The Silk Roads" , author: "Peter Frankopan", cover:"silk.jpg", link:"https://www.ebay.com/itm/366535498664"} ,
        {title:"A Short History of Nearly Everything", author:"Bill Bryson", cover:"story.jpg" ,link:"https://www.ebay.com/itm/285323125877"}
    ] ,
    environment :[
        {title:"Silent Spring" , author: "Rachel Carson" , cover:"spring.jpg",link:"https://www.ebay.com/itm/366571923230"} ,
        {title:"The Uninhabitable Earth" , author:"David Wallace-Wells", cover:"earth.jpg",link:"https://www.ebay.com/itm/303056358167"} ,
        {title: "Braiding Sweetgrass" , author: "Robin Wall Kimmerer", cover:"grass.jpg",link:"https://www.ebay.com/itm/364225098104"} ,
        {title:"The Hidden Life of Trees", author:"Peter Wohlleben", cover:"trees.jpg",link:"https://www.ebay.com/itm/354632311891"}
    ] ,
    dev :[
        {title:"Atomic Habits" , author: "James Clear" , cover:"habits.jpg",link:"https://www.ebay.com/itm/314401752347"} ,
        {title:"Deep Work" , author:"Cal Newport", cover:"work.webp",link:"https://www.ebay.com/itm/314624538590"} ,
        {title: "The Psychology of Money" , author: "Morgan Housel", cover:"money.jpg",link:"https://www.ebay.com/itm/256997036845"} ,
        {title:"Mindset", author:"Carol S. Dweck", cover:"mindset.webp", link:"https://www.ebay.com/itm/276155644997"}
    ] ,
    science : [
        {title:"Cosmos" , author: "Carl Sagan" , cover:"cosmos.webp",link:"https://www.ebay.com/itm/226073406257"} ,
        {title:"A Brief History of Time" , author:"Stephen Hawking", cover:"time.jpg",link:"https://www.ebay.com/itm/402776457621"} ,
        {title: "Brief Answers to the Big Questions" , author: "Stephen Hawking", cover:"answers.webp",link:"https://www.ebay.com/itm/354624714386"} ,
        {title:"The Innovators", author:"Walter Isaacson", cover:"innovators.jpg",link:"https://www.ebay.com/itm/403146208839"}
    ],
    novels : [
        {title:"1984" , author: "George Orwell" , cover:"1984.jpg",link:"https://www.ebay.com/itm/398238514646"} ,
        {title:"To Kill a Mockingbird" , author:"Harper Lee", cover:"mock.jfif",link:"https://www.ebay.com/p/23165"} ,
        {title: "The Alchemist" , author: "Paulo Coelho", cover:"the.jfif",link:"https://www.ebay.com/itm/166795404973"} ,
        {title:"The Great Gatsby", author:"F. Scott Fitzgerald", cover:"gatsby.webp",link:"https://www.ebay.com/itm/366529394791"}
    ] ,
    mystery :[
        {title:"The Silent Patient" , author: "Alex Michaelides" , cover:"silent.webp",link:"https://www.ebay.com/itm/393453848804"} ,
        {title:"Gone Girl" , author:"Gillian Flynn", cover:"gone.webp",link:"https://www.ebay.com/itm/366554708517"} ,
        {title: "And Then There Were None" , author: "Agatha Christie", cover:"there.webp",link:"https://www.ebay.com/itm/800096281731"} ,
        {title:"The Girl on the Train", author:"Paula Hawkins", cover:"girl.jpg",link:"https://www.ebay.com/itm/302517379297"}
    ] ,
    sci : [
        {title:"Dune" , author: "Frank Herbert" , cover:"dune.webp",link:"https://www.ebay.com/itm/366047172223"} ,
        {title:"Project Hail Mary" , author:"Andy Weir", cover:"mary.jpg",link:"https://www.ebay.com/itm/389027653023"} ,
        {title: "Neuromancer" , author: "William Gibson", cover:"neur.png",link:"https://www.ebay.com/itm/366515914487"} ,
        {title:"The Hobbit", author:"J.R.R. Tolkien", cover:"hobbit.jfif",link:"https://www.ebay.com/itm/363343612089"}
    ]

}
let booksGrid=document.querySelector('.books');
function disp(booksList) {
    let cardsHTML=''; 
    booksList.forEach(book => {
        cardsHTML+=`
        <div class="bookCard">
        <a href="${book.link}", target="_blank"> <img src="${book.cover}"></a>
        <h4 class="title">${book.title}</h4> 
        <p class="author">${book.author}</p>
        </div> 
    
        `;
    }

    );
    booksGrid.innerHTML += cardsHTML;
}
let buttons= document.querySelectorAll('.cat button'); 
buttons.forEach(button=> {
    button.addEventListener('click', () => {
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        let categoryName = button.getAttribute('data-category');
        booksGrid.innerHTML = '';
        if(categoryName=="all") {
            let keys = ['philosophy', 'history', 'environment', 'dev', 'science', 'novels', 'mystery', 'sci'];
            keys.forEach(key => {
                disp(categories[key]);
            });
        }
        else {
        
        disp(categories[categoryName]);
        }
    });
});
let surprise=document.querySelector('.surp');
function rndm () {
    let cats = ['philosophy', 'history', 'environment', 'dev', 'science', 'novels', 'mystery', 'sci'];
    let rndmCat=cats[Math.floor(Math.random() * cats.length)];
    let booksRndm=categories[rndmCat];
     let rndmBook=booksRndm[Math.floor(Math.random() * booksRndm.length)];
     booksGrid.innerHTML = '';
    disp([rndmBook]);
}
surprise.addEventListener ('click' , rndm );
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.cat button[data-category="all"]').click();
});


