const parent = React.createElement(
    "div",
    {id:"parent"},
    [React.createElement(
        "div",
        {id:"child"},[
        React.createElement("h1",{},"i am a h1 tag"),
        React.createElement("h2",{},"i am a h2 tag")
    ]),React.createElement(
        "div",
        {id:"child2"},[
        React.createElement("h6",{},"i am a h6 tag"),
        React.createElement("h5",{},"i am a h5 tag")
    ])]
);

const root = ReactDOM.createRoot(document.getElementById("header"));
    root.render(parent);



/**
const heading = React.createElement("h1",
    {id: "heading", xyz: "abc"},
    "Hellooo world from React!"
);*/
    