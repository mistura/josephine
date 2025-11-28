const path = require('path');

const express = require('express');
const bodyParser = require('body-parser')

require('dotenv').config()


const nodemailer = require('nodemailer')
const sendgridTransport = require('nodemailer-sendgrid-transport')

const sendgridApi = process.env.SENDGRIDKEY


const transporter = nodemailer.createTransport(sendgridTransport({
  auth: {
    api_key: sendgridApi
  }
}))

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, 'public')));

app.get("/index", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/gallery", (req, res) => {
  res.sendFile(__dirname + "/gallery.html");
});

app.get("/services", (req, res) => {
  res.sendFile(__dirname + "/services.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/contact.html");
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});


app.post("/contact", (req, res) => {

  res.cookie('setAlert', '', { maxAge: 0 })
  
  transporter.sendMail({
    /* to: `${req.body.email}`, */
    to: `josephineplace02@gmail.com`,
    from: `josephineplace02@gmail.com`,
    subject: `BOOKING ENQUIRY - ${req.body.name}`,
    html: `
    <h3>You have recieved a booking enquiry from ${req.body.name}.</h3>
    <p>Kindly find below the enquiry details</p>
    <div><b>E-mail: </b> ${req.body.email}</div>
    <div><b>Phone: </b> ${req.body.phone}</div>
    <div><b>Content: </b> ${req.body.comments}</div>
    `
  }).then(result => {
    console.log('transporter', result)
    res.cookie('setAlert','success', { maxAge: 12000 })
    return result
  }).then(result => {
    return res.redirect("/contact");
  }).catch(err => {
    console.log('transporter err', err)

    res.cookie('setAlert','alert', { maxAge: 12000 })
    
    return res.redirect("/contact");    

  })

});

app.get("/*", (req, res) => {
  res.sendFile(__dirname + "/404.html");
});


app.listen(process.env.PORT || 3000, () => {
  console.log("Application started and Listening on port 3000");
});
// (Certificate ID: 15210151) 