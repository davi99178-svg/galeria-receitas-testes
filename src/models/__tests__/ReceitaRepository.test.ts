import fs from "fs";
import { ReceitaRepository } from "../ReceitaRepository";
import { Receita } from "../../entities/Receita";

describe("ReceitaRepository", () => {

    const arquivo = "receitas_teste.json";

    beforeEach(() => {
        if (fs.existsSync(arquivo)) {
            fs.unlinkSync(arquivo);
        }
    });

    afterAll(() => {
        if (fs.existsSync(arquivo)) {
            fs.unlinkSync(arquivo);
        }
    });

    test("Criar receita", async () => {
        const repo = new ReceitaRepository(arquivo);

        const r = await repo.criar("Bolo", "Bom", "30 min", null);

        expect(r).toBeInstanceOf(Receita);
        expect(r.id).toBe(1);
    });

    test("Criar com foto", async () => {
        const repo = new ReceitaRepository(arquivo);

        const r = await repo.criar("Pizza", "Boa", "40 min", "/uploads/foto.jpg");

        expect(r.foto).toBe("/uploads/foto.jpg");
    });

    test("Listar", async () => {
        const repo = new ReceitaRepository(arquivo);

        await repo.criar("Bolo", "Receita de bolo", "10 min", null);
        await repo.criar("Pizza", "Receita de pizza", "20 min", null);

        const lista = await repo.listar();

        expect(lista).toHaveLength(2);
        expect(lista[0].titulo).toBe("Bolo");
        expect(lista[1].titulo).toBe("Pizza");
    });

    test("Buscar por id", async () => {
        const repo = new ReceitaRepository(arquivo);

        await repo.criar("Bolo", "Bom", "30", null);

        const r = await repo.buscarPorId(1);

        expect(r).toBeDefined();
        expect(r?.titulo).toBe("Bolo");
    });

    test("Buscar inexistente", async () => {
        const repo = new ReceitaRepository(arquivo);

        const r = await repo.buscarPorId(999);

        expect(r).toBeUndefined();
    });

    test("Remover existente", async () => {
        const repo = new ReceitaRepository(arquivo);

        await repo.criar("Bolo", "Bom", "30", null);

        const ok = await repo.remover(1);
        const lista = await repo.listar();

        expect(ok).toBe(true);
        expect(lista).toHaveLength(0);
    });

    test("Remover inexistente", async () => {
        const repo = new ReceitaRepository(arquivo);

        const ok = await repo.remover(999);

        expect(ok).toBe(false);
    });

    test("Criar com titulo vazio", async () => {
        const repo = new ReceitaRepository(arquivo);

        await expect(
            repo.criar("", "", "", null)
        ).rejects.toThrow();
    });

});