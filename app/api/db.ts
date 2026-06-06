export const  books=[
    {
        id: 1,
        title: 'Book 1',
        author: 'John Doe',
        price: 100,
    },
    {
        id: 2,
        title: 'Book 2',
        author: 'John Doe2',
        price: 100,
    },
    {
        id: 3,
        title: 'Book 3',
        author: 'John Doe',
        price: 100,
    },{
        id: 4,
        title: 'Book 4',
        author: 'John Doe 4s',
        price: 100,
    }

]

export type  booksType =keyof typeof books[0];