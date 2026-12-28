const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();

// GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: String
    }
`);

// Resolvers
const root = {
    hello: () => "Hello GraphQL!",
    student: () => "Rahul"
};

// GraphQL API
app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start Server
app.listen(4000, () => {
    console.log("Server running on http://localhost:4000/graphql");
});