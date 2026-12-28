const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        getStudent: String
    }
`);

// Define Resolver Functions
const root = {
    hello: () => {
        return "Hello World!";
    },

    getStudent: () => {
        return "Name: Anuj, Course: CSE Data Science";
    }
};

// Create GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/graphql");
});