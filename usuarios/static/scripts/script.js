document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MÁSCARA DE TELEFONE
    // =====================================

    const telefone = document.getElementById(
        "telefone"
    );

    if (telefone) {

        telefone.addEventListener("input", function () {

            let value = this.value.replace(/\D/g, "");

            if (value.length > 11) {
                value = value.substring(0, 11);
            }

            value = value.replace(
                /^(\d{2})(\d)/,
                "($1) $2"
            );

            value = value.replace(
                /(\d{5})(\d)/,
                "$1-$2"
            );

            this.value = value;

        });

    }

    // =====================================
    // PESQUISA DE LIDERANÇAS
    // =====================================

    const filtro = document.getElementById(
        "filtro-liderancas"
    );

    const itens = document.querySelectorAll(
        ".lideranca-item"
    );

    if (filtro) {

        filtro.addEventListener("input", function () {

            const texto = this.value
                .toLowerCase()
                .trim();

            itens.forEach(function (item) {

                const conteudo = item.textContent
                    .toLowerCase();

                item.style.display = conteudo.includes(texto)
                    ? ""
                    : "none";

            });

        });

    }

    // =====================================
    // CONTROLE DAS JUSTIFICATIVAS
    // =====================================

    document.querySelectorAll(
        ".lideranca-checkbox"
    ).forEach(function (checkbox) {

        const item = checkbox.closest(
            ".lideranca-item"
        );

        if (!item) return;

        const justificativa = item.querySelector(
            ".justificativa-lideranca"
        );

        if (!justificativa) return;

        function atualizarJustificativa() {

            const presente = item.querySelector(
                ".lideranca-presente"
            );

            // Liderança presente:
            // justificativa desabilitada.
            if (presente) {

                justificativa.disabled = true;
                return;
            }

            // Liderança já vinculada na edição:
            // permite justificativa se ausente.
            if (checkbox.disabled && checkbox.checked) {

                justificativa.disabled = false;
                return;
            }

            // Cadastro ou nova liderança na edição.
            justificativa.disabled = !checkbox.checked;
        }

        checkbox.addEventListener(
            "change",
            atualizarJustificativa
        );

        atualizarJustificativa();

    });

    const selects = document.querySelectorAll(
        ".select-presenca"
    );
    
    selects.forEach(function(select) {

        const linha = select.closest("tr");
        if (!linha) return;
        const justificativa = linha.querySelector(
            ".justificativa-presenca"
        );
        if (!justificativa) return;

        function atualizarSituacao() {

            if (select.value === "true") {

                linha.style.backgroundColor = "#ddffe0";

                justificativa.disabled = true;

            } else {

                linha.style.backgroundColor = "#ffd3d3";

                justificativa.disabled = false;

            }

        }

        select.addEventListener(
            "change",
            atualizarSituacao
        );

        atualizarSituacao();

    });

});

