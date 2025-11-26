//  <div id="parant">
//        <div id="child">
//               <h1>Hello naveen</h1>
//        </div>
//  </div>
 

 
//  const heading=React.createElement("h1",{id:"head"},"hello from the react");
//         const root=ReactDOM.createRoot(document.getElementById("root"));
//         root.render(heading)


const container=React.createElement("div",{id:"parent"},
              [React.createElement("div",{id:"child"},
                     [React.createElement("h1",{id:"heading"},"this is from the child"),
                     React.createElement("h2",{id:"head2"},"heleo from this siblling")]
              ),
              React.createElement("div",{id:"child"},
                     [React.createElement("h1",{id:"heading"},"this is from the child"),
                     React.createElement("h2",{id:"head2"},"heleo from this siblling")]
              )]
)

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(container);

// this is javascript:
// const root=document.getElementById("root");

// const heading=document.createElement("h1");
// heading.id="head" and we can use setAttribute also.
// heading.textContent="hello Js Dev";
// root.appendChild(heading);
