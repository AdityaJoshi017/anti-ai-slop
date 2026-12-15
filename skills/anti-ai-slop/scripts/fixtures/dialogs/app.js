// alert("old debug");
/* confirm("Delete?")
   alert("multi line comment") */
const help = "Never call alert('x') in production";
const msg = 'use confirm() sparingly';
alert("Saved");
if (!confirm("Delete this order?")) return;
window.prompt("Name?");
swal.alert("custom lib, not native");
