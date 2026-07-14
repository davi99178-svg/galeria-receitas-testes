import { Receita } from "../Receita";

describe("Receita", () => {

    test("Criar receita com dados corretos", () => {
        const r = new Receita(1, "Bolo", "Delicioso", "30 min");

        expect(r.id).toBe(1);
        expect(r.titulo).toBe("Bolo");
        expect(r.descricao).toBe("Delicioso");
        expect(r.tempo).toBe("30 min");
        expect(r.foto).toBeNull();
    });

    test("Criar receita com foto", () => {
        const r = new Receita(1, "Bolo", "Delicioso", "30 min", "/uploads/foto.jpg");

        expect(r.foto).toBe("/uploads/foto.jpg");
    });

    test("Validar titulo vazio", () => {
        const erros = Receita.validar({ titulo: "" });

        expect(erros).toContain("Titulo obrigatorio");
    });

    test("Validar titulo curto", () => {
        const erros = Receita.validar({ titulo: "ab" });

        expect(erros).toContain("Titulo deve ter pelo menos 3 caracteres");
    });

    test("Validar titulo correto", () => {
        const erros = Receita.validar({ titulo: "Bolo de Chocolate" });

        expect(erros).toHaveLength(0);
    });

    test("fromJSON", () => {
        const json = {
            id: 1,
            titulo: "Bolo",
            descricao: "Bom",
            tempo: "30 min",
            foto: null
        };

        const r = Receita.fromJSON(json);

        expect(r).toBeInstanceOf(Receita);
        expect(r.id).toBe(1);
        expect(r.titulo).toBe("Bolo");
    });

    test("toJSON", () => {
        const r = new Receita(1, "Bolo", "Bom", "30 min");

        expect(r.toJSON()).toEqual({
            id: 1,
            titulo: "Bolo",
            descricao: "Bom",
            tempo: "30 min",
            foto: null
        });
    });

    test("Setter titulo vazio lança erro", () => {
        const r = new Receita(1, "Bolo", "Bom", "30 min");

        expect(() => {
            r.titulo = "";
        }).toThrow("Titulo obrigatorio");
    });

    test("Setter titulo válido atualiza", () => {
        const r = new Receita(1, "Bolo", "Bom", "30 min");

        r.titulo = "Novo";

        expect(r.titulo).toBe("Novo");
    });

    test("Setter foto", () => {
        const r = new Receita(1, "Bolo", "Bom", "30 min");

        r.foto = "/uploads/nova.jpg";

        expect(r.foto).toBe("/uploads/nova.jpg");
    });

});