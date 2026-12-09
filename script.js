window.onload = function () {

    // ============================================================
    //  КАЛЬКУЛЯТОР
    // ============================================================

    const outputElement = document.getElementById("result");

    if (outputElement) {
        let a = '';
        let b = '';
        let expressionResult = '';
        let selectedOperation = null;

        const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]');

        function onDigitButtonClicked(digit) {
            if (!selectedOperation) {
                if ((digit != '.') || (digit == '.' && !a.includes(digit))) {
                    a += digit;
                }
                outputElement.innerHTML = a;
            } else {
                if ((digit != '.') || (digit == '.' && !b.includes(digit))) {
                    b += digit;
                    outputElement.innerHTML = b;
                }
            }
        }

        digitButtons.forEach(button => {
            button.onclick = function () {
                const digitValue = button.innerHTML;
                onDigitButtonClicked(digitValue);
            };
        });

        document.getElementById("btn_op_mult").onclick = function () {
            if (a === '') return;
            selectedOperation = 'x';
        };
        document.getElementById("btn_op_plus").onclick = function () {
            if (a === '') return;
            selectedOperation = '+';
        };
        document.getElementById("btn_op_minus").onclick = function () {
            if (a === '') return;
            selectedOperation = '-';
        };
        document.getElementById("btn_op_div").onclick = function () {
            if (a === '') return;
            selectedOperation = '/';
        };

        const squareBtn = document.getElementById("btn_op_square");
        if (squareBtn) {
            squareBtn.onclick = function () {
                if (a === '') return;
                const num = Number(a);
                a = (num * num).toString();
                b = '';
                selectedOperation = null;
                outputElement.innerHTML = a;
            };
        }

        document.getElementById("btn_op_clear").onclick = function () {
            a = '';
            b = '';
            selectedOperation = null;
            expressionResult = '';
            outputElement.innerHTML = 0;
        };

        const signBtn = document.getElementById("btn_op_sign");
        if (signBtn) {
            signBtn.onclick = function () {
                if (!selectedOperation) {
                    if (a === '') return;
                    a = (Number(a) * -1).toString();
                    outputElement.innerHTML = a;
                } else {
                    if (b === '') return;
                    b = (Number(b) * -1).toString();
                    outputElement.innerHTML = b;
                }
            };
        }

        const percentBtn = document.getElementById("btn_op_percent");
        if (percentBtn) {
            percentBtn.onclick = function () {
                if (!selectedOperation) {
                    if (a === '') return;
                    a = (Number(a) / 100).toString();
                    outputElement.innerHTML = a;
                } else {
                    if (b === '') return;
                    b = (Number(b) / 100).toString();
                    outputElement.innerHTML = b;
                }
            };
        }

        document.getElementById("btn_op_equal").onclick = function () {
            if (a === '' || b === '' || !selectedOperation) return;

            switch (selectedOperation) {
                case 'x': expressionResult = (+a) * (+b); break;
                case '+': expressionResult = (+a) + (+b); break;
                case '-': expressionResult = (+a) - (+b); break;
                case '/': expressionResult = (+a) / (+b); break;
            }

            a = expressionResult.toString();
            b = '';
            selectedOperation = null;
            outputElement.innerHTML = a;
        };
    }
};