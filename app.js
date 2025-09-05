
        function Calculater(value) {
            document.getElementById("display").value += value;
        }

        function Calculate() {
            try {
                let result = eval(document.getElementById("display").value);
                document.getElementById("display").value = result;
            } catch (error) {
                document.getElementById("display").value = "Error";
            }
        }

        function Clear() {
            document.getElementById("display").value = "";
        }
 