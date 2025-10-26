//import express library
const express = require('express')
//getting routing from server
const router = express.Router()

//This line is like importing a method or library. In this case is the wyr_questions.js file
const randomWYRQuestion = require('../model/wyr_questions')

router.get('/', (req, res,next) => {
    res.send('Placeholder for home page');
})

//Get request-response for wyr directory request, creates an js object and then gives a JSON response of the js object.
router.get('/wyr', (req, res, next) => {
   /* const wyr = {
        'question': 'Live in a circle house or a triangle house',
        'answer1': 'circle house',
        'answer2': 'triangle house'
    }*/
    //I call the function randomWYRQuestions to get a random object.
    //I can call the function because wyr_questions exports the function.
    const wyr = randomWYRQuestion()
    res.json(wyr)
})

module.exports = router