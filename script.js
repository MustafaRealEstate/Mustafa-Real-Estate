document.addEventListener("DOMContentLoaded", () => {

const properties = [];

const container = document.getElementById("properties");

if(properties.length === 0){

container.innerHTML = `
<div style="text-align:center;padding:60px;">
<h2>No properties available yet.</h2>
<p>لا توجد عقارات متاحة بعد.</p>
</div>
`;

}

});
