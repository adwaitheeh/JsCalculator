

        function add() {
            let a = Number(document.getElementById("a").value);
            let b = Number(document.getElementById("b").value);
            result.textContent = a+b;
        }
        function sub() {
            let a = Number(document.getElementById("a").value);
            let b = Number(document.getElementById("b").value);
            result.textContent = a-b;
        }
        function multi() {
            let a = Number(document.getElementById("a").value);
            let b = Number(document.getElementById("b").value);
            result.textContent = a*b;
        }
        function div() {
            let a = Number(document.getElementById("a").value);
            let b = Number(document.getElementById("b").value);
            result.textContent = a/b;
        }
        let result = document.getElementById("result");