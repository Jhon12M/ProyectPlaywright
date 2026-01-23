import { test, Browser, Page, expect } from "@playwright/test"


(async () => {
    let browser: Browser;
    let page: Page;

    test.describe("Navegacion en Freerange Testers", () => {

        const secciones = [
            { nombre: "Cursos", url: "/cursos", titulo: "Cursos" },
            { nombre: "Udemy", url: "/udemy", titulo: "Udemy" },
            { nombre: "Recursos", url: "/recursos", titulo: "Recursos" }
        ];

        for (const seccion of secciones) {

        test(`Validar redirección a "${seccion.nombre}"`, async ({ page }) => {

            await test.step("Abrir la pagina de Freerangetesters", async () => {
              await page.goto("https://www.freerangetesters.com");
              await expect(page).toHaveTitle("Free Range Testers");
            });

            await test.step(`Cuando hago click en "${seccion.nombre}"`, async () => {
                page.locator('#page_header').getByRole('link', { name: seccion.nombre, exact: true }).click();
                await page.waitForURL(`**${seccion.url}`);
            });

            await test.step(`Entonces debo ser redirigido a la sección de "${seccion.titulo}"`, async () => {
                await expect(page).toHaveTitle(seccion.titulo);
            });
        }); 

        }
    
    })

})();
