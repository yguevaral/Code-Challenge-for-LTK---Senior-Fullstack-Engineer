import express from 'express';  
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

const listOfNames = [
        {
            id: 1,
            name: 'Product A',
            reviews: [
                { id: 1, content: 'Great product!' },
                { id: 2, content: 'Good value for money.' },
                { id: 3, content: 'Would buy again.' },
                { id: 4, content: 'Highly recommended!' },
                { id: 5, content: 'Exceeded my expectations.' }
            ]
        },
        {
            id: 2,
            name: 'Product B',
            reviews: [
                { id: 1, content: 'Not what I expected.' },
                { id: 2, content: 'Poor quality.' },
                { id: 3, content: 'Would not recommend.' },
                { id: 4, content: 'Disappointed with the purchase.' },
                { id: 5, content: 'Customer service was unhelpful.' }
            ]
        },
        {
            id: 3,
            name: 'Product C',  
            reviews: [
                { id: 1, content: 'Average product.' },
                { id: 2, content: 'Nothing special.' },
                { id: 3, content: 'It works as expected.' },
                { id: 4, content: 'Decent for the price.' },
                { id: 5, content: 'Mediocre experience.' }
            ]
        }
    
    ];

app.get('/products', (req, res) => {

    try {

        res.status(200).json(listOfNames);
        
    } catch (error) {
        res.status(500).json([]);
        
    }
    
});


app.get('/products/:id/reviews', (req, res) => {

    console.log(req.params.id);
    try {

        if( listOfNames[req.params.id] ){
        res.status(200).json(listOfNames[req.params.id]);
    }
    else{
        res.status(204).json([]);
    }
        
    } catch (error) {
        res.status(500).json([]);
    }
    
});

app.post('/products/:id/reviews', (req, res) => {
        
    console.log(req.body);

    if(req.body.rating < 1 || req.body.rating > 5 ){
        return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    if( req.body.comment === undefined || req.body.comment.length < 10 ){
        return res.status(400).json({ message: 'Content must be at least 10 characters long' });
    }

    try {

        res.status(201).json({ message: 'Product created successfully' });
        
    } catch (error) {
        res.status(500).json({ message: 'Error creating product' });
        
    }
    
});