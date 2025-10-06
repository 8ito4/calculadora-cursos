class CourseCalculator {
    constructor() {
        this.courses = {
            livres: [
                { name: "Análise de Riscos", hours: 4 },
                { name: "Aplicação de Estudos de Risco para Industria Naval e Offshore", hours: 8 },
                { name: "Atmosfera Explosiva", hours: 8 },
                { name: "Materiais Perigosos (Dangerous Goods By Air And By Sea)", hours: 8 },
                { name: "F-Gás Segurança com Fluidos Refrigerantes", hours: 8 },
                { name: "Introdução a ISO 9001", hours: 4 },
                { name: "Introdução a ISO 14001", hours: 4 },
                { name: "Introdução a ISO 45001", hours: 4 },
                { name: "ISM Code - Código Internacional de Gerenciamento de Segurança", hours: 4 },
                { name: "Legislação Marítima e de SMS Aplicadas ao Ambiente Offshore", hours: 4 },
                { name: "Legislação de SMS Aplicadas às FPSOS, Navios e Embarcações em Geral", hours: 4 },
                { name: "Proteção das Mãos", hours: 8 },
                { name: "Resposta a Emergência de Derramamento de Óleo (PEI/SOPEP)", hours: 4 },
                { name: "Treinamento Básico de Segurança Contra H2S", hours: 8 },
                { name: "Formação de auditores", hours: 8 },
                { name: "Levantamento a avaliação de perigos/riscos e aspectos/impactos", hours: 6 }
            ],
            capacitacao: [
                { name: "Gestão de Não Conformidades", hours: 8 },
                { name: "Gestão de Segurança – ANP SGSO", hours: 8 },
                { name: "PCA Programa de Conservação Auditiva", hours: 8 },
                { name: "Permissão de trabalho (PT)", hours: 4 },
                { name: "PPR Programa de Proteção Respiratória", hours: 8 },
                { name: "Prevenção e Combate a Princípios de Incêndio", hours: 4 },
                { name: "Programas Brasileiros de Saúde e Segurança Ocupacional", hours: 4 },
                { name: "Sistema de Gerenciamento de Segurança Ocupacional", hours: 4 },
                { name: "Técnicas de Percepção de Perigos e Riscos – TPR", hours: 4 },
                { name: "Gestão de Não Conformidades", hours: 16 },
                { name: "Gestão de Informação Documentada", hours: 6 },
                { name: "Gestão de QSMS baseada em Processos", hours: 8 },
                { name: "Indicadores de desempenho e dashboards", hours: 6 },
                { name: "Treinamento em Liderança", hours: 8 }
            ],
            normativos: [
                { name: "NR 6 – Treinamento de EPI - Uso Adequado, Guarda e Conservação", hours: 4 },
                { name: "NR 10 – Curso Básico de Segurança em Instalações e Serviços com Eletricidade", hours: 40 },
                { name: "NR 10 – Curso Complementar de Segurança em Instalações e Serviços com Eletricidade – SEP", hours: 40 },
                { name: "NR 11/NR 34.10 – Curso Básico de Segurança em Operações de Movimentação de Carga", hours: 20 },
                { name: "NR 11/NR 34.10 – Curso Complementar para Operadores de Equipamento de Guindar", hours: 20 },
                { name: "NR 11/NR 34.10 – Curso Complementar para Operadores de Empilhadeira", hours: 20 },
                { name: "NR 11/NR 34.10 – Curso Complementar para Operadores de Ponte Rolante", hours: 20 },
                { name: "NR 12 – Capacitação para Operação Segura de Máquinas e Equipamentos", hours: 8 },
                { name: "NR 17 – Ergonomia", hours: 2 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Intermediário Classe I", hours: 12 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Intermediário Classe I – Reciclagem", hours: 4 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado I", hours: 20 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado I – Reciclagem", hours: 4 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado II", hours: 32 },
                { name: "NR 20 – Líquidos Inflamáveis e Combustíveis – Avançado II – Reciclagem", hours: 4 },
                { name: "NR 26 - Sinalização de Segurança", hours: 4 },
                { name: "NR 30 – Capacitação e Treinamento Inicial", hours: 4 },
                { name: "NR 33 – Capacitação dos Trabalhadores Autorizados e Vigias de Espaço Confinado", hours: 16 },
                { name: "NR 33 – Capacitação dos Trabalhadores Autorizados e Vigias de Espaço Confinado – Reciclagem", hours: 8 },
                { name: "NR 33 – Capacitação de Supervisor de Entrada de Espaço Confinado", hours: 40 },
                { name: "NR 33 – Capacitação de Supervisor de Entrada de Espaço Confinado – Reciclagem", hours: 8 },
                { name: "NR 33/35 – Resgate Técnico Industrial em Altura e/ou em Espaço Confinado", hours: 40 },
                { name: "NR 34 – Interpretação da Norma", hours: 8 },
                { name: "NR 34.3 – Capacitação e Treinamento Admissional / Periódico", hours: 6 },
                { name: "NR 34.3 – Capacitação e Treinamento Admissional / Periódico – Reciclagem", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Geral", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades com Solda", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades com Maçarico", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades com Máquinas Portáteis Rotativas", hours: 4 },
                { name: "NR 34.5 – Curso Básico de Segurança para Trabalhos a Quente – Módulo Específico para Atividades de Tratamento Mecânico", hours: 4 },
                { name: "NR 34.5 – Curso Básico para Observador de Trabalhos a Quente", hours: 8 },
                { name: "NR 34.9 – Treinamento para Atividades de Pintura", hours: 4 },
                { name: "NR 35/NR 34.6 – Capacitação para Trabalho em Altura", hours: 8 },
                { name: "NR 35 – Salvamento e Resgate em Trabalho em Altura", hours: 16 },
                { name: "NR 37 - Primeiro Embarque", hours: 6 },
                { name: "NR 37 - Treinamento Básico", hours: 4 },
                { name: "NR 37 - Treinamento Avançado", hours: 8 },
                { name: "NR 37 - Complementar de Alta Tensão", hours: 16 },
                { name: "NR-37 - Básico de Segurança em Operações de Movimentação de Carga e Transporte de Pessoas", hours: 20 }
            ]
        };

        this.savedPrices = {}; // Structure: { categoria: { courseIndex: { idioma: { modalidade: priceData } } } }

        this.initializeElements();
        this.attachEventListeners();
        this.loadFromStorage();
    }

    initializeElements() {
        this.categoriaSelect = document.getElementById('categoria');
        this.cursoSelect = document.getElementById('curso');
        this.idiomaSelect = document.getElementById('idioma');
        this.modalidadeSelect = document.getElementById('modalidade');
        this.valorHoraInput = document.getElementById('valorHora');
        this.valorTotalDisplay = document.getElementById('valorTotal');
        this.cursoInfoDisplay = document.getElementById('cursoInfo');
        this.modalOverlay = document.getElementById('modalOverlay');
        this.gerenciarBtn = document.getElementById('gerenciarCursos');
        this.modalClose = document.getElementById('modalClose');

        // Additional pricing inputs
        this.valorCursoFechadoInput = document.getElementById('valorCursoFechado');
        this.valorAlunoInput = document.getElementById('valorAluno');
        this.numAlunosInput = document.getElementById('numAlunos');
        this.valorAssinaturaInput = document.getElementById('valorAssinatura');
        this.valorCustomizacaoInput = document.getElementById('valorCustomizacao');
        this.valorUsuarioAtivoInput = document.getElementById('valorUsuarioAtivo');
        this.numUsuariosAtivosInput = document.getElementById('numUsuariosAtivos');
        this.valorUsuariosLicenciadosInput = document.getElementById('valorUsuariosLicenciados');
        this.numUsuariosLicenciadosInput = document.getElementById('numUsuariosLicenciados');
        this.valorLicencaAnualInput = document.getElementById('valorLicencaAnual');
        this.valorModuloBasicoInput = document.getElementById('valorModuloBasico');
        this.numModulosExtrasInput = document.getElementById('numModulosExtras');
        this.valorModuloExtraInput = document.getElementById('valorModuloExtra');
        this.valorTaxaSetupInput = document.getElementById('valorTaxaSetup');
        
        // New elements for saved prices
        this.pricingActions = document.getElementById('pricingActions');
        this.savePriceBtn = document.getElementById('savePrice');
        this.savedPricesContainer = document.getElementById('savedPrices');
    }

    attachEventListeners() {
        this.categoriaSelect.addEventListener('change', () => this.onCategoriaChange());
        this.cursoSelect.addEventListener('change', () => this.calculateValue());
        this.idiomaSelect.addEventListener('change', () => this.calculateValue());
        this.modalidadeSelect.addEventListener('change', () => this.onModalidadeChange());
        this.valorHoraInput.addEventListener('input', () => this.calculateValue());
        
        // Additional pricing listeners
        this.valorCursoFechadoInput.addEventListener('input', () => this.calculateValue());
        this.valorAlunoInput.addEventListener('input', () => this.calculateValue());
        this.numAlunosInput.addEventListener('input', () => this.calculateValue());
        this.valorAssinaturaInput.addEventListener('input', () => this.calculateValue());
        this.valorCustomizacaoInput.addEventListener('input', () => this.calculateValue());
        this.valorUsuarioAtivoInput.addEventListener('input', () => this.calculateValue());
        this.numUsuariosAtivosInput.addEventListener('input', () => this.calculateValue());
        this.valorUsuariosLicenciadosInput.addEventListener('input', () => this.calculateValue());
        this.numUsuariosLicenciadosInput.addEventListener('input', () => this.calculateValue());
        this.valorLicencaAnualInput.addEventListener('input', () => this.calculateValue());
        this.valorModuloBasicoInput.addEventListener('input', () => this.calculateValue());
        this.numModulosExtrasInput.addEventListener('input', () => this.calculateValue());
        this.valorModuloExtraInput.addEventListener('input', () => this.calculateValue());
        this.valorTaxaSetupInput.addEventListener('input', () => this.calculateValue());
        
        // Saved prices functionality
        this.savePriceBtn.addEventListener('click', () => this.saveCurrentPrice());
        
        this.gerenciarBtn.addEventListener('click', () => this.openModal());
        this.modalClose.addEventListener('click', () => this.closeModal());
        this.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.modalOverlay) this.closeModal();
        });

        // Tab functionality
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Add course form
        document.getElementById('addCourseForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addCourse();
        });

        // Edit category filter
        document.getElementById('editCategoria').addEventListener('change', () => {
            this.renderCoursesList();
        });
    }

    onCategoriaChange() {
        const categoria = this.categoriaSelect.value;
        const cursoSelect = this.cursoSelect;
        
        cursoSelect.innerHTML = '<option value="">Selecione um curso</option>';
        
        if (categoria && this.courses[categoria]) {
            cursoSelect.disabled = false;
            this.courses[categoria].forEach((course, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = course.name;
                cursoSelect.appendChild(option);
            });
        } else {
            cursoSelect.disabled = true;
            cursoSelect.innerHTML = '<option value="">Selecione primeiro uma categoria</option>';
        }
        
        this.calculateValue();
    }

    onModalidadeChange() {
        const modalidade = this.modalidadeSelect.value;
        
        // Hide all pricing groups
        document.getElementById('valorHoraGroup').classList.add('hidden');
        document.getElementById('valorCursoFechadoGroup').classList.add('hidden');
        document.getElementById('valorAlunoGroup').classList.add('hidden');
        document.getElementById('valorAssinaturaGroup').classList.add('hidden');
        document.getElementById('valorCustomizacaoGroup').classList.add('hidden');
        document.getElementById('valorUsuarioAtivoGroup').classList.add('hidden');
        document.getElementById('valorUsuariosLicenciadosGroup').classList.add('hidden');
        document.getElementById('valorLicencaAnualGroup').classList.add('hidden');
        document.getElementById('valorFreemiumGroup').classList.add('hidden');
        document.getElementById('valorTaxaSetupGroup').classList.add('hidden');

        // Show relevant group based on modalidade
        switch(modalidade) {
            case 'por_hora':
                document.getElementById('valorHoraGroup').classList.remove('hidden');
                break;
            case 'curso_fechado':
                document.getElementById('valorCursoFechadoGroup').classList.remove('hidden');
                break;
            case 'por_aluno':
                document.getElementById('valorAlunoGroup').classList.remove('hidden');
                break;
            case 'assinatura_mensal':
                document.getElementById('valorAssinaturaGroup').classList.remove('hidden');
                break;
            case 'customizacao':
                document.getElementById('valorCustomizacaoGroup').classList.remove('hidden');
                break;
            case 'usuario_ativo':
                document.getElementById('valorUsuarioAtivoGroup').classList.remove('hidden');
                break;
            case 'usuarios_licenciados':
                document.getElementById('valorUsuariosLicenciadosGroup').classList.remove('hidden');
                break;
            case 'licenca_anual':
                document.getElementById('valorLicencaAnualGroup').classList.remove('hidden');
                break;
            case 'freemium':
                document.getElementById('valorFreemiumGroup').classList.remove('hidden');
                break;
            case 'taxa_setup':
                document.getElementById('valorTaxaSetupGroup').classList.remove('hidden');
                break;
        }

        this.calculateValue();
    }

    calculateValue() {
        const categoria = this.categoriaSelect.value;
        const cursoIndex = this.cursoSelect.value;
        const idioma = this.idiomaSelect.value;
        const modalidade = this.modalidadeSelect.value;

        if (!categoria || cursoIndex === '' || !this.courses[categoria] || !this.courses[categoria][cursoIndex]) {
            this.valorTotalDisplay.textContent = 'R$ 0,00';
            this.cursoInfoDisplay.innerHTML = '<span class="carga-horaria">Carga horária: -</span>';
            this.pricingActions.style.display = 'none';
            this.displaySavedPrices();
            return;
        }

        const course = this.courses[categoria][cursoIndex];
        let valorTotal = 0;
        let infoExtra = '';

        switch(modalidade) {
            case 'por_hora':
                const valorHora = parseFloat(this.valorHoraInput.value) || 0;
                valorTotal = valorHora * course.hours;
                break;
            
            case 'curso_fechado':
                valorTotal = parseFloat(this.valorCursoFechadoInput.value) || 0;
                infoExtra = 'Valor fixo por curso';
                break;
            
            case 'por_aluno':
                const valorAluno = parseFloat(this.valorAlunoInput.value) || 0;
                const numAlunos = parseInt(this.numAlunosInput.value) || 0;
                valorTotal = valorAluno * numAlunos;
                infoExtra = `${numAlunos} aluno(s)`;
                break;
            
            case 'assinatura_mensal':
                valorTotal = parseFloat(this.valorAssinaturaInput.value) || 0;
                infoExtra = 'Acesso ao catálogo mensal';
                break;
            
            case 'customizacao':
                valorTotal = parseFloat(this.valorCustomizacaoInput.value) || 0;
                infoExtra = 'Desenvolvimento exclusivo';
                break;
            
            case 'usuario_ativo':
                const valorUsuarioAtivo = parseFloat(this.valorUsuarioAtivoInput.value) || 0;
                const numUsuariosAtivos = parseInt(this.numUsuariosAtivosInput.value) || 0;
                valorTotal = valorUsuarioAtivo * numUsuariosAtivos;
                infoExtra = `${numUsuariosAtivos} usuário(s) ativo(s)/mês`;
                break;
            
            case 'usuarios_licenciados':
                const valorBase = parseFloat(this.valorUsuariosLicenciadosInput.value) || 0;
                const numUsuariosLicenciados = parseInt(this.numUsuariosLicenciadosInput.value) || 0;
                valorTotal = valorBase * numUsuariosLicenciados;
                infoExtra = `${numUsuariosLicenciados} usuário(s) licenciado(s)`;
                break;
            
            case 'licenca_anual':
                valorTotal = parseFloat(this.valorLicencaAnualInput.value) || 0;
                infoExtra = 'Licença anual fixa';
                break;
            
            case 'freemium':
                const valorModuloBasico = parseFloat(this.valorModuloBasicoInput.value) || 0;
                const numModulosExtras = parseInt(this.numModulosExtrasInput.value) || 0;
                const valorModuloExtra = parseFloat(this.valorModuloExtraInput.value) || 0;
                valorTotal = valorModuloBasico + (numModulosExtras * valorModuloExtra);
                infoExtra = `Básico + ${numModulosExtras} módulo(s) extra(s)`;
                break;
            
            case 'taxa_setup':
                valorTotal = parseFloat(this.valorTaxaSetupInput.value) || 0;
                infoExtra = 'Taxa única de implementação';
                break;
        }

        // Apply 30% increase for English
        if (idioma === 'ingles') {
            valorTotal *= 1.3;
        }

        this.valorTotalDisplay.textContent = this.formatCurrency(valorTotal);
        
        let cursoInfoHTML = `<span class="carga-horaria">Carga horária: ${course.hours}h</span>`;
        if (infoExtra) {
            cursoInfoHTML += `<span class="carga-horaria">${infoExtra}</span>`;
        }
        this.cursoInfoDisplay.innerHTML = cursoInfoHTML;

        // Show save/update button if there's a valid value
        if (valorTotal > 0) {
            this.pricingActions.style.display = 'flex';
            const existingPrice = this.getSavedPrice(categoria, cursoIndex, idioma, modalidade);
            if (existingPrice) {
                this.savePriceBtn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="m18.5 2.5 A2.121 2.121 0 0 1 21 5.621l-9 9L7 17l2-5 9-9z"/>
                    </svg>
                    Atualizar Preço
                `;
            } else {
                this.savePriceBtn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                        <polyline points="17 21 17 13 7 13 7 21"/>
                        <polyline points="7 3 7 8 15 8"/>
                    </svg>
                    Salvar Preço
                `;
            }
        } else {
            this.pricingActions.style.display = 'none';
        }

        this.displaySavedPrices();
    }

    saveCurrentPrice() {
        const categoria = this.categoriaSelect.value;
        const cursoIndex = this.cursoSelect.value;
        const idioma = this.idiomaSelect.value;
        const modalidade = this.modalidadeSelect.value;

        if (!categoria || cursoIndex === '' || !this.courses[categoria] || !this.courses[categoria][cursoIndex]) {
            return;
        }

        const course = this.courses[categoria][cursoIndex];
        const valorText = this.valorTotalDisplay.textContent;
        const valorNumeric = parseFloat(valorText.replace('R$', '').replace(/\./g, '').replace(',', '.').trim());

        if (valorNumeric <= 0) {
            alert('Por favor, calcule um valor válido antes de salvar.');
            return;
        }

        // Get current input values based on modalidade
        const inputValues = this.getCurrentInputValues(modalidade);

        // Initialize nested structure if needed
        if (!this.savedPrices[categoria]) this.savedPrices[categoria] = {};
        if (!this.savedPrices[categoria][cursoIndex]) this.savedPrices[categoria][cursoIndex] = {};
        if (!this.savedPrices[categoria][cursoIndex][idioma]) this.savedPrices[categoria][cursoIndex][idioma] = {};

        // Save price data
        this.savedPrices[categoria][cursoIndex][idioma][modalidade] = {
            courseName: course.name,
            hours: course.hours,
            value: valorNumeric,
            modalidade: modalidade,
            idioma: idioma,
            inputValues: inputValues,
            timestamp: Date.now()
        };

        this.saveToStorage();
        this.displaySavedPrices();
        
        const existingPrice = this.getSavedPrice(categoria, cursoIndex, idioma, modalidade);
        if (existingPrice) {
            alert('Preço atualizado com sucesso!');
        } else {
            alert('Preço salvo com sucesso!');
        }
    }

    getCurrentInputValues(modalidade) {
        const values = { modalidade };
        
        switch(modalidade) {
            case 'por_hora':
                values.valorHora = parseFloat(this.valorHoraInput.value) || 0;
                break;
            case 'curso_fechado':
                values.valorCursoFechado = parseFloat(this.valorCursoFechadoInput.value) || 0;
                break;
            case 'por_aluno':
                values.valorAluno = parseFloat(this.valorAlunoInput.value) || 0;
                values.numAlunos = parseInt(this.numAlunosInput.value) || 0;
                break;
            case 'assinatura_mensal':
                values.valorAssinatura = parseFloat(this.valorAssinaturaInput.value) || 0;
                break;
            case 'customizacao':
                values.valorCustomizacao = parseFloat(this.valorCustomizacaoInput.value) || 0;
                break;
            case 'usuario_ativo':
                values.valorUsuarioAtivo = parseFloat(this.valorUsuarioAtivoInput.value) || 0;
                values.numUsuariosAtivos = parseInt(this.numUsuariosAtivosInput.value) || 0;
                break;
            case 'usuarios_licenciados':
                values.valorUsuariosLicenciados = parseFloat(this.valorUsuariosLicenciadosInput.value) || 0;
                values.numUsuariosLicenciados = parseInt(this.numUsuariosLicenciadosInput.value) || 0;
                break;
            case 'licenca_anual':
                values.valorLicencaAnual = parseFloat(this.valorLicencaAnualInput.value) || 0;
                break;
            case 'freemium':
                values.valorModuloBasico = parseFloat(this.valorModuloBasicoInput.value) || 0;
                values.numModulosExtras = parseInt(this.numModulosExtrasInput.value) || 0;
                values.valorModuloExtra = parseFloat(this.valorModuloExtraInput.value) || 0;
                break;
            case 'taxa_setup':
                values.valorTaxaSetup = parseFloat(this.valorTaxaSetupInput.value) || 0;
                break;
        }
        
        return values;
    }

    getSavedPrice(categoria, cursoIndex, idioma, modalidade) {
        if (!this.savedPrices[categoria]) return null;
        if (!this.savedPrices[categoria][cursoIndex]) return null;
        if (!this.savedPrices[categoria][cursoIndex][idioma]) return null;
        return this.savedPrices[categoria][cursoIndex][idioma][modalidade] || null;
    }

    displaySavedPrices() {
        const categoria = this.categoriaSelect.value;
        const cursoIndex = this.cursoSelect.value;

        if (!categoria || cursoIndex === '' || !this.savedPrices[categoria] || !this.savedPrices[categoria][cursoIndex]) {
            this.savedPricesContainer.innerHTML = '';
            return;
        }

        const coursePrices = this.savedPrices[categoria][cursoIndex];
        let html = '<h4>Valores Definidos</h4>';

        let hasPrices = false;
        Object.keys(coursePrices).forEach(idioma => {
            Object.keys(coursePrices[idioma]).forEach(modalidade => {
                hasPrices = true;
                const priceData = coursePrices[idioma][modalidade];
                const idiomaDisplay = idioma === 'ingles' ? 'Inglês' : 'Português';
                const modalidadeDisplay = this.getModalidadeDisplayName(modalidade);

                html += `
                    <div class="saved-price-item">
                        <div class="saved-price-header">
                            <div>
                                <div class="saved-price-name">${priceData.courseName}</div>
                                <div class="saved-price-value">${this.formatCurrency(priceData.value)}</div>
                            </div>
                        </div>
                        <div class="saved-price-details">
                            <span><strong>Modalidade:</strong> ${modalidadeDisplay}</span>
                            <span><strong>Idioma:</strong> ${idiomaDisplay}</span>
                            <span><strong>Carga Horária:</strong> ${priceData.hours}h</span>
                        </div>
                        <div class="saved-price-actions">
                            <button class="btn-load" onclick="app.loadSavedPrice('${categoria}', '${cursoIndex}', '${idioma}', '${modalidade}')">
                                Carregar
                            </button>
                            <button class="btn-delete-price" onclick="app.deleteSavedPrice('${categoria}', '${cursoIndex}', '${idioma}', '${modalidade}')">
                                Excluir
                            </button>
                        </div>
                    </div>
                `;
            });
        });

        if (!hasPrices) {
            this.savedPricesContainer.innerHTML = '';
        } else {
            this.savedPricesContainer.innerHTML = html;
        }
    }

    getModalidadeDisplayName(modalidade) {
        const names = {
            'por_hora': 'Por Hora',
            'curso_fechado': 'Curso Fechado / Pacote',
            'por_aluno': 'Por Aluno',
            'assinatura_mensal': 'Assinatura Mensal (Catálogo)',
            'customizacao': 'Customização Adicional',
            'usuario_ativo': 'Por Usuário Ativo',
            'usuarios_licenciados': 'Por Usuários Licenciados',
            'licenca_anual': 'Licença Anual Fixa',
            'freemium': 'Freemium ou Por Módulos',
            'taxa_setup': 'Taxa de Setup / Implementação'
        };
        return names[modalidade] || modalidade;
    }

    loadSavedPrice(categoria, cursoIndex, idioma, modalidade) {
        // Set the form values
        this.categoriaSelect.value = categoria;
        this.onCategoriaChange();
        
        setTimeout(() => {
            this.cursoSelect.value = cursoIndex;
            this.idiomaSelect.value = idioma;
            this.modalidadeSelect.value = modalidade;
            this.onModalidadeChange();
            
            // Load saved input values
            const priceData = this.getSavedPrice(categoria, cursoIndex, idioma, modalidade);
            if (priceData && priceData.inputValues) {
                this.loadInputValues(priceData.inputValues);
            }
            
            this.calculateValue();
        }, 100);
    }

    loadInputValues(values) {
        switch(values.modalidade) {
            case 'por_hora':
                this.valorHoraInput.value = values.valorHora || '';
                break;
            case 'curso_fechado':
                this.valorCursoFechadoInput.value = values.valorCursoFechado || '';
                break;
            case 'por_aluno':
                this.valorAlunoInput.value = values.valorAluno || '';
                this.numAlunosInput.value = values.numAlunos || '';
                break;
            case 'assinatura_mensal':
                this.valorAssinaturaInput.value = values.valorAssinatura || '';
                break;
            case 'customizacao':
                this.valorCustomizacaoInput.value = values.valorCustomizacao || '';
                break;
            case 'usuario_ativo':
                this.valorUsuarioAtivoInput.value = values.valorUsuarioAtivo || '';
                this.numUsuariosAtivosInput.value = values.numUsuariosAtivos || '';
                break;
            case 'usuarios_licenciados':
                this.valorUsuariosLicenciadosInput.value = values.valorUsuariosLicenciados || '';
                this.numUsuariosLicenciadosInput.value = values.numUsuariosLicenciados || '';
                break;
            case 'licenca_anual':
                this.valorLicencaAnualInput.value = values.valorLicencaAnual || '';
                break;
            case 'freemium':
                this.valorModuloBasicoInput.value = values.valorModuloBasico || '';
                this.numModulosExtrasInput.value = values.numModulosExtras || '';
                this.valorModuloExtraInput.value = values.valorModuloExtra || '';
                break;
            case 'taxa_setup':
                this.valorTaxaSetupInput.value = values.valorTaxaSetup || '';
                break;
        }
    }

    deleteSavedPrice(categoria, cursoIndex, idioma, modalidade) {
        if (confirm('Tem certeza que deseja excluir este preço salvo?')) {
            if (this.savedPrices[categoria] && 
                this.savedPrices[categoria][cursoIndex] && 
                this.savedPrices[categoria][cursoIndex][idioma]) {
                delete this.savedPrices[categoria][cursoIndex][idioma][modalidade];
                
                // Clean up empty objects
                if (Object.keys(this.savedPrices[categoria][cursoIndex][idioma]).length === 0) {
                    delete this.savedPrices[categoria][cursoIndex][idioma];
                }
                if (Object.keys(this.savedPrices[categoria][cursoIndex]).length === 0) {
                    delete this.savedPrices[categoria][cursoIndex];
                }
                if (Object.keys(this.savedPrices[categoria]).length === 0) {
                    delete this.savedPrices[categoria];
                }
                
                this.saveToStorage();
                this.displaySavedPrices();
                alert('Preço excluído com sucesso!');
            }
        }
    }

    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    }

    openModal() {
        this.modalOverlay.classList.add('active');
        this.renderCoursesList();
    }

    closeModal() {
        this.modalOverlay.classList.remove('active');
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}Tab`).classList.add('active');
    }

    addCourse() {
        const categoria = document.getElementById('newCategoria').value;
        const nome = document.getElementById('newNome').value.trim();
        const cargaHoraria = parseInt(document.getElementById('newCargaHoraria').value);

        if (!categoria || !nome || !cargaHoraria) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        const newCourse = { name: nome, hours: cargaHoraria };
        this.courses[categoria].push(newCourse);
        
        // Reset form
        document.getElementById('addCourseForm').reset();
        
        // Update UI
        this.onCategoriaChange();
        this.renderCoursesList();
        this.saveToStorage();
        
        alert('Curso adicionado com sucesso!');
    }

    renderCoursesList() {
        const coursesList = document.getElementById('coursesList');
        const filterCategoria = document.getElementById('editCategoria').value;
        
        coursesList.innerHTML = '';

        Object.keys(this.courses).forEach(categoria => {
            if (filterCategoria && filterCategoria !== categoria) return;

            this.courses[categoria].forEach((course, index) => {
                const courseItem = document.createElement('div');
                courseItem.className = 'course-item';
                courseItem.innerHTML = `
                    <div class="course-info">
                        <h4>${course.name}</h4>
                        <p>${this.getCategoryDisplayName(categoria)} • ${course.hours}h</p>
                    </div>
                    <div class="course-actions">
                        <button class="btn-edit" onclick="app.editCourse('${categoria}', ${index})">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="m18.5 2.5 A2.121 2.121 0 0 1 21 5.621l-9 9L7 17l2-5 9-9z"/>
                            </svg>
                        </button>
                        <button class="btn-delete" onclick="app.deleteCourse('${categoria}', ${index})">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3,6 5,6 21,6"/>
                                <path d="M19,6V20a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6M8,6V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2V6"/>
                            </svg>
                        </button>
                    </div>
                `;
                coursesList.appendChild(courseItem);
            });
        });
    }

    getCategoryDisplayName(categoria) {
        const names = {
            livres: 'Livres',
            capacitacao: 'Capacitação',
            normativos: 'Normativos'
        };
        return names[categoria] || categoria;
    }

    editCourse(categoria, index) {
        const course = this.courses[categoria][index];
        const newName = prompt('Nome do curso:', course.name);
        if (newName === null) return;
        
        const newHours = prompt('Carga horária (horas):', course.hours);
        if (newHours === null) return;
        
        const hours = parseInt(newHours);
        if (isNaN(hours) || hours < 1) {
            alert('Carga horária deve ser um número válido maior que 0.');
            return;
        }

        this.courses[categoria][index] = { name: newName.trim(), hours };
        this.onCategoriaChange();
        this.renderCoursesList();
        this.saveToStorage();
    }

    deleteCourse(categoria, index) {
        const course = this.courses[categoria][index];
        if (confirm(`Tem certeza que deseja excluir o curso "${course.name}"?`)) {
            this.courses[categoria].splice(index, 1);
            this.onCategoriaChange();
            this.renderCoursesList();
            this.saveToStorage();
        }
    }

    saveToStorage() {
        localStorage.setItem('courseCalculatorData', JSON.stringify(this.courses));
        localStorage.setItem('courseCalculatorPrices', JSON.stringify(this.savedPrices));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('courseCalculatorData');
        if (saved) {
            this.courses = JSON.parse(saved);
        }
        
        const savedPrices = localStorage.getItem('courseCalculatorPrices');
        if (savedPrices) {
            this.savedPrices = JSON.parse(savedPrices);
        }
    }
}

// Initialize the application
const app = new CourseCalculator();