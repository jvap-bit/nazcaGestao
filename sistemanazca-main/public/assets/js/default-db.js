const DEFAULT_DB = {
    "pops":  [
                 {
                     "cod":  "AL 001",
                     "titulo":  "PROGRAMAÇÃO, RECEBIMENTO E ARMAZENAMENTO DE MP E EMBALAGENS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE PCP, ASSISTENTE ADM ALMOXARIFADO, AUXÍLIAR ADM ALMOXARIFADO, AUXILIAR DE ALMOXARIFADO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR FISCAL, COMPRADOR, OPERADOR DE EMPILHADEIRA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PROGRAMAÇÃO, RECEBIMENTO E ARMAZENAMENTO DE MP E EMBALAGENS | Setores: ALMOXARIFADO, FINANCEIRO, LOGÍSTICA, PCP, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "AL 002",
                     "titulo":  "UTILIZAÇÃO DE EMPILHADEIRA",
                     "ver":  "01",
                     "setor":  "ALMOXARIFADO",
                     "cargos":  "ASSISTENTE ADM ALMOXARIFADO, AUXÍLIAR ADM ALMOXARIFADO, AUXILIAR DE ALMOXARIFADO, OPERADOR DE EMPILHADEIRA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "UTILIZAÇÃO DE EMPILHADEIRA | Setores: ALMOXARIFADO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "AL 003",
                     "titulo":  "SEPARAÇÃO DE EMBALAGEM E SEMI ACABADO E DEVOLUÇÃO DE SOBRAS DE PRODUÇÃO",
                     "ver":  "01",
                     "setor":  "ALMOXARIFADO",
                     "cargos":  "ASSISTENTE ADM ALMOXARIFADO, AUXÍLIAR ADM ALMOXARIFADO, AUXILIAR DE ALMOXARIFADO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, OPERADOR DE EMPILHADEIRA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "SEPARAÇÃO DE EMBALAGEM E SEMI ACABADO E DEVOLUÇÃO DE SOBRAS DE PRODUÇÃO | Setores: ALMOXARIFADO, LOGÍSTICA",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 005",
                     "titulo":  "AMOSTRAGEM E ANÁLISE DE ÁGUA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "AMOSTRAGEM E ANÁLISE DE ÁGUA | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 006",
                     "titulo":  "CONTROLE ESTATÍSCO DE PROCESSO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, LÍDER DE PRODUÇÃO, OPERADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CONTROLE ESTATÍSCO DE PROCESSO | Setores: PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 007",
                     "titulo":  "UTILIZAÇÃO DO CHUVEIRO DE EMERGÊNCIA E LAVA OLHOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE P\u0026D, ESTAGIÁRIO, PESQUISADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "UTILIZAÇÃO DO CHUVEIRO DE EMERGÊNCIA E LAVA OLHOS | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 008",
                     "titulo":  "Calibração e Utilização pHmetro Quimis Q400AS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "Calibração e Utilização pHmetro Quimis Q400AS | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 009",
                     "titulo":  "PREPARO E CONTROLE DE SOLUÇÕES E REAGENTES",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PREPARO E CONTROLE DE SOLUÇÕES E REAGENTES | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 010",
                     "titulo":  "AMOSTRAGEM, ANÁLISE E LIBERAÇÃO FÍSICO QUÍMICA DE PRODUTO ACABADO, SEMIACABADO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE P\u0026D, AUXILIAR ADM DE PRODUCAO, AUXILIAR DE MANIPULAÇÃO, ESTAGIÁRIO, GERENTE INDUSTRIAL, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "AMOSTRAGEM, ANÁLISE E LIBERAÇÃO FÍSICO QUÍMICA DE PRODUTO ACABADO, SEMIACABADO | Setores: MANIPULAÇÃO, MANUTENÇÃO, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 011",
                     "titulo":  "CALIBRAÇÃO E UTILIZAÇÃO DO ANALISADOR DE CLORO HANNA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CALIBRAÇÃO E UTILIZAÇÃO DO ANALISADOR DE CLORO HANNA | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 012",
                     "titulo":  "AMOSTRAGEM E RETENÇÃO DE PRODUTO ACABADO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MICROBILOGIA, ANALISTA DE PCP, ASSISTENTE DA QUALIDADE, ASSISTENTE DE PCP, COORDENADOR INDUSTRIAL, ESTAGIÁRIO, LÍDER DE PRODUÇÃO, OPERADOR, SUPERVISORA DE PCP",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "AMOSTRAGEM E RETENÇÃO DE PRODUTO ACABADO | Setores: PCP, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 013",
                     "titulo":  "ANÁLISE DE ÁGUA DE ENXÁGUE E LIBERAÇÃO DE EQUIPAMENTOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, AUXILIAR DE MANIPULAÇÃO, ESTAGIÁRIO, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ANÁLISE DE ÁGUA DE ENXÁGUE E LIBERAÇÃO DE EQUIPAMENTOS | Setores: INDUSTRIAL, MANIPULAÇÃO, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 014",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DA CENTRÍFUGA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DA CENTRÍFUGA | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 015",
                     "titulo":  "CALIBRAÇÃO E UTILIZAÇÃO COLORÍMETRO QUIMIS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CALIBRAÇÃO E UTILIZAÇÃO COLORÍMETRO QUIMIS | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 016",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DO VISCOSÍMETRO DIGITAL BROOKFIELD",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DO VISCOSÍMETRO DIGITAL BROOKFIELD | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 017",
                     "titulo":  "BOAS PRÁTICAS DE SEGURANÇA EM LABORATÓRIO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "BOAS PRÁTICAS DE SEGURANÇA EM LABORATÓRIO | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 018",
                     "titulo":  "RECEBIMENTO, ARMAZENAMENTO, AMOSTRAGEM, ANÁLISE E LIBERAÇÃO DE MATERIAL DE EMBALAGEM",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE LABORATÓRIO, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DA QUALIDADE, AUXÍLIAR ADM ALMOXARIFADO, AUXILIAR DE ALMOXARIFADO, ESTAGIÁRIO, INSPETOR DE QUALIDADE, LÍDER DE ALMOXARIFADO, OPERADOR DE EMPILHADEIRA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "RECEBIMENTO, ARMAZENAMENTO, AMOSTRAGEM, ANÁLISE E LIBERAÇÃO DE MATERIAL DE EMBALAGEM | Setores: ALMOXARIFADO, DE, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 019",
                     "titulo":  "RECEBIMENTO, ARMAZENAMENTO, AMOSTRAGEM, ANÁLISE E LIBERAÇÃO DE MATÉRIA PRIMA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MICROBIOLOGIA, ANALISTA DE PCP, ASSISTENTE DA QUALIDADE, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE PCP, AUXÍLIAR ADM ALMOXARIFADO, AUXILIAR DE ALMOXARIFADO, AUXILIAR DE PCP, ESTAGIÁRIO, OPERADOR DE EMPILHADEIRA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "RECEBIMENTO, ARMAZENAMENTO, AMOSTRAGEM, ANÁLISE E LIBERAÇÃO DE MATÉRIA PRIMA | Setores: ALMOXARIFADO, PCP, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 020",
                     "titulo":  "CALIBRAÇÃO E UTILIZAÇÃO PHMETRO GEHSAKA PG 2000",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CALIBRAÇÃO E UTILIZAÇÃO PHMETRO GEHSAKA PG 2000 | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 021",
                     "titulo":  "ESTUDO DE SHELF LIFE",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE PCP, ASSISTENTE DA QUALIDADE, ASSISTENTE DE ASSUNTOS REGULATÓRIOS, ASSISTENTE DE P\u0026D, ASSISTENTE DE PCP, AUXILIAR ADM DE PRODUCAO, AUXILIAR DE LABORATÓRIO, AUXILIAR DE PCP, ESTAGIÁRIO, LÍDER DE PRODUÇÃO, PESQUISADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ESTUDO DE SHELF LIFE | Setores: INDUSTRIAL, P\u0026D, PCP, PRODUÇÃO, Qualidade, REGULATÓRIOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 022",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DO AGITADOR MECÂNICO FISATOM 713 D",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DO AGITADOR MECÂNICO FISATOM 713 D | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 023",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA CAPELA DE EXAUSTÃO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE MANUTENÇÃO, ESTAGIÁRIO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA CAPELA DE EXAUSTÃO | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 024",
                     "titulo":  "CALIBRAÇÃO E UTILIZAÇÃO DO TURBIDÍMETRO QUIMIS Q279P",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CALIBRAÇÃO E UTILIZAÇÃO DO TURBIDÍMETRO QUIMIS Q279P | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 025",
                     "titulo":  "CALIBRAÇÃO E UTILIZAÇÃO DO CONDUTIVÍMETRO DIGIMED",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CALIBRAÇÃO E UTILIZAÇÃO DO CONDUTIVÍMETRO DIGIMED | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 026",
                     "titulo":  "UTILIZAÇÃO, LIMPEZA E MANUTENÇÃO DA SALA DE AMOSTRAGEM",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE MANUTENÇÃO, AUXÍLIAR DE LIMPEZA, ESTAGIÁRIO, LÍDER DE LIMPEZA, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "UTILIZAÇÃO, LIMPEZA E MANUTENÇÃO DA SALA DE AMOSTRAGEM | Setores: LIMPEZA, MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 027",
                     "titulo":  "LIMPEZA E SANITIZAÇÃO DE BARRILETE DE ÁGUA DESMINERALIZADA 20 L",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE LABORATÓRIO, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E SANITIZAÇÃO DE BARRILETE DE ÁGUA DESMINERALIZADA 20 L | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 028",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DO VISCOSÍMETRO ANAÇÓGICO BROOKFIELD",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DO VISCOSÍMETRO ANAÇÓGICO BROOKFIELD | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 030",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DA BALANÇA METTLER TOLEDO PB3002-S",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DA BALANÇA METTLER TOLEDO PB3002-S | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 031",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DA CHAPA DE AQUECIMENTO FISATOM 509",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DA CHAPA DE AQUECIMENTO FISATOM 509 | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 032",
                     "titulo":  "UTILIZÇÃO E LIMPEZA DO REFIGERADOR CONSUL CRC08",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DE LABORATÓRIO, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "UTILIZÇÃO E LIMPEZA DO REFIGERADOR CONSUL CRC08 | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 033",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DA ESTUFA FABBE PRIMAR 219",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE LABORATÓRIO, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DA ESTUFA FABBE PRIMAR 219 | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "CQ 034",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DA BALANÇA ANALÍTICA TOLEDO AB204",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DE LABORATÓRIO, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DA BALANÇA ANALÍTICA TOLEDO AB204 | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DE 001",
                     "titulo":  "DESENVOLVIMENTO DE EMBALAGEM",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE MARKETING, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE P\u0026D, ASSISTENTE DE QUALIDADE (GQ), COMPRADOR, COORDENADORA DE MARKETING, ESTAGIÁRIO, GERENTE DE SUPRIMENTOS, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "DESENVOLVIMENTO DE EMBALAGEM | Setores: DE, MARKETING, P\u0026D, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DE 002",
                     "titulo":  "TESTE DE DESENVOLVIMENTO DE EMBALAGEM",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE MANUTENÇÃO, ANALISTA DE PCP, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE DESENVOLVIMENTO DE EMBALAGENS, ASSISTENTE DE PCP, AUXILIAR DE PCP, COMPRADOR, GERENTE DE SUPRIMENTOS, GERENTE INDUSTRIAL, LÍDER DE PRODUÇÃO, PESQUISADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "TESTE DE DESENVOLVIMENTO DE EMBALAGEM | Setores: DE, INDUSTRIAL, MANUTENÇÃO, P\u0026D, PCP, PRODUÇÃO, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DE 003",
                     "titulo":  "ESTUDO DE COMPATIBILIDADE DE EMBALAGEM",
                     "ver":  "01",
                     "setor":  "DE",
                     "cargos":  "ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE P\u0026D, ESTAGIÁRIO DE P\u0026D, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ESTUDO DE COMPATIBILIDADE DE EMBALAGEM | Setores: DE, P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DE 004",
                     "titulo":  "ROTINA DE DESENVOLVIMENTO DE EMBALAGENS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE MANUTENÇÃO, ANALISTA DE MARKETING, ANALISTA DE PCP, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE DESENVOLVIMENTO DE EMBALAGENS, ASSISTENTE DE PCP, AUXILIAR DE PCP, COMPRADOR, COORDENADORA DE MARKETING, GERENTE DE SUPRIMENTOS, GERENTE INDUSTRIAL, LÍDER DE PRODUÇÃO, PESQUISADOR, SUPERVISOR CONTÁBIL, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ROTINA DE DESENVOLVIMENTO DE EMBALAGENS | Setores: DE, FINANCEIRO, INDUSTRIAL, MANUTENÇÃO, MARKETING, P\u0026D, PCP, PRODUÇÃO, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DE 005",
                     "titulo":  "ETAPAS DE PROJETOS DE EMBALAGENS PARA NOVOS PRODUTOS",
                     "ver":  "01",
                     "setor":  "MARKETING",
                     "cargos":  "ANALISTA DE MARKETING, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE P\u0026D, AUXÍLIAR ADM ALMOXARIFADO, COMPRADOR, COORDENADORA DE MARKETING, GERENTE DE SUPRIMENTOS, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR CONTÁBIL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ETAPAS DE PROJETOS DE EMBALAGENS PARA NOVOS PRODUTOS | Setores: ALMOXARIFADO, DE, FINANCEIRO, MARKETING, P\u0026D, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DE 006",
                     "titulo":  "DEFINIÇÃO PARA PADRÃO DE COR DE EMBALAGENS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE MARKETING, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE QUALIDADE (GQ), COORDENADORA DE MARKETING, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "DEFINIÇÃO PARA PADRÃO DE COR DE EMBALAGENS | Setores: DE, MARKETING, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP  019",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA AGITADOR GEHAKA AM -20",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, GERENTE DE QUALIDADE",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA AGITADOR GEHAKA AM -20 | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 001",
                     "titulo":  "LIMPEZA E SANITIZAÇÃO BARRILETE DE ÁGUA DESMINERALIZADA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DE P\u0026D, ASSISTENTE DE QUALIDADE (GQ), ESTAGIÁRIO, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E SANITIZAÇÃO BARRILETE DE ÁGUA DESMINERALIZADA | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 002",
                     "titulo":  "TRANSFERÊNCIA DE ESCALA",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "TRANSFERÊNCIA DE ESCALA | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 003",
                     "titulo":  "ROTINAS DO LABORATORIO P\u0026D",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ROTINAS DO LABORATORIO P\u0026D | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 004",
                     "titulo":  "MANUSEIO E LIMPEZA DO REATOR DE INOX 10 KG",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ASSISTENTE DE P\u0026D, ESTAGIÁRIO, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "MANUSEIO E LIMPEZA DO REATOR DE INOX 10 KG | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 005",
                     "titulo":  "OPERAÇÃO E LIMPEZA DO VISCOSÍMETRO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DE P\u0026D, ASSISTENTE DE QUALIDADE (GQ), ESTAGIÁRIO, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DO VISCOSÍMETRO | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 006",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA CABINE DE LUZ CAC 6",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DA QUALIDADE, ASSISTENTE DE P\u0026D, ESTAGIÁRIO, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA CABINE DE LUZ CAC 6 | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 007",
                     "titulo":  "DESENVOLVIMENTO DE FORMULAÇÕES",
                     "ver":  "01",
                     "setor":  "FISCAL",
                     "cargos":  "ANALISTA CONTABIL SR, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE CUSTO PLENO, ANALISTA DE DESIGN JR, ANALISTA DE MARKETING JR, ANALISTA DE PCP, ANALISTA DE QUALIDADE PLENO, ANALISTA DE TRADE MKT JR, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ANALISTA FISCAL SR, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE PCP, ASSISTENTE DE RELACIONAMENTO E SAC, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR FISCAL, COMPRADOR JR, COMPRADOR PL, COORDENADORA DE MKT DIGITAL, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, INSPETOR DE QUALIDADE, OPERADOR DE EMPILHADEIRA, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR FISCAL, SUPERVISORA CONTABIL E CUSTOS, SUPERVISORA DE TESOURARIA E PLANEJAMENTO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "DESENVOLVIMENTO DE FORMULAÇÕES | Setores: DE, FISCAL, LOGÍSTICA, MARKETING, P\u0026D, PRODUÇÃO, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 008",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DO PH HANNA HI 221",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DO PH HANNA HI 221 | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 009",
                     "titulo":  "ESTUDO DE ESTABILIDADE",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE P\u0026D, ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ESTUDO DE ESTABILIDADE | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 010",
                     "titulo":  "DETERMINAÇÃO DE CURVA DE VISCOSIDADE",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "DETERMINAÇÃO DE CURVA DE VISCOSIDADE | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 011",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DA BALANÇA METTLER PB 3002 - S",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DA BALANÇA METTLER PB 3002 - S | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 012",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA CHAPA DE AQUECIMENTO GEHAKA HP-2050",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ASSISTENTE DE P\u0026D, ESTAGIÁRIO, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA CHAPA DE AQUECIMENTO GEHAKA HP-2050 | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 013",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA CHAPA DE AQUECIMENTO FISATOM 501",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ASSISTENTE DE P\u0026D, ESTAGIÁRIO, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA CHAPA DE AQUECIMENTO FISATOM 501 | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 014",
                     "titulo":  "OPERAÇÃO E LMPEZA DA  CENTRIGUGA FANRM EXCELSA 2206",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LMPEZA DA  CENTRIGUGA FANRM EXCELSA 2206 | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 015",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA BALANÇA ANALÍTICA GEHAKA AG 200",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DA QUALIDADE, ASSISTENTE DE P\u0026D, ESTAGIÁRIO, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA BALANÇA ANALÍTICA GEHAKA AG 200 | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 016",
                     "titulo":  "OPERAÇÃO E LIMPEZA DO AGITADOR MAGNÉTICO GEHAKA ECO SPIN",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DO AGITADOR MAGNÉTICO GEHAKA ECO SPIN | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 017",
                     "titulo":  "AVALIAÇÃO DE NOVAS MATERIAS PRIMASE CONTRA TIPOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE P\u0026D, ASSISTENTE DE PCP, AUXILIAR DE PCP, COMPRADOR, ESTAGIÁRIO, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR CONTÁBIL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "AVALIAÇÃO DE NOVAS MATERIAS PRIMASE CONTRA TIPOS | Setores: FINANCEIRO, P\u0026D, PCP, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 018",
                     "titulo":  "UTILIZAÇÃO E LIMPEZA DO PHMETRO DE BANCADA GEHAKA PG 2000",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DA QUALIDADE, ASSISTENTE DE P\u0026D, ESTAGIÁRIO, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "UTILIZAÇÃO E LIMPEZA DO PHMETRO DE BANCADA GEHAKA PG 2000 | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 019",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA AGITADOR GEHAKA AM -20",
                     "ver":  "01",
                     "setor":  "P\u0026D",
                     "cargos":  "ESTAGIÁRIO, GERENTE DE DP, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA AGITADOR GEHAKA AM -20 | Setores: P\u0026D",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "DP 020",
                     "titulo":  "OPERAÇÃO E LIMPEZA DA AGITADOR FISATOM 713 D",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO E LIMPEZA DA AGITADOR FISATOM 713 D | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "EX 001",
                     "titulo":  "RECEBIMENTO E ANÁLISE DE PRODUTOS DEVOLVIDOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE LABORATÓRIO, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE DA QUALIDADE, ASSISTENTE DE FINANCEIRO, ASSISTENTE DE LOGÍSTICA, CONFERENTE, ESTAGIÁRIO, GERENTE DE LOGISTICA, GERENTE FINANCEIRO, LÍDER DE LOGÍSTICA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "RECEBIMENTO E ANÁLISE DE PRODUTOS DEVOLVIDOS | Setores: FINANCEIRO, LOGÍSTICA, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "EX 002",
                     "titulo":  "LOGÍSTICA E EXPEDIÇÃO",
                     "ver":  "01",
                     "setor":  "LOGÍSTICA",
                     "cargos":  "ANALISTA DE LOGÍSTICA, AUXILIAR DE LOGÍSTICA, CONFERENTE, LÍDER DE LOGÍSTICA, LÍDER DE PRODUÇÃO, OPERADOR DE EMPILAHDEIRA, SUPERVISOR DE LOGÍSTICA, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LOGÍSTICA E EXPEDIÇÃO | Setores: LOGÍSTICA, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "EX 003",
                     "titulo":  "RASTREABILIDADE  DE PRODUTO",
                     "ver":  "01",
                     "setor":  "VENDAS",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO, GERENTE DE LOGISTICA, SUPERVISOR DE VENDAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "RASTREABILIDADE  DE PRODUTO | Setores: LOGÍSTICA, Qualidade, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "FN 016",
                     "titulo":  "INVENTARIO DE PRODUTO ACABADO",
                     "ver":  "01",
                     "setor":  "FISCAL",
                     "cargos":  "ANALISTA DE CUSTO PLENO, ANALISTA DE LOGISTICA JR, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE DE LOGÍSTICA, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR DE ALMOXARIFADO E LOGISTICA, CONFERENTE, OPERADOR DE EMPILHADEIRA, SUPERVISORA CONTABIL E CUSTOS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "INVENTARIO DE PRODUTO ACABADO | Setores: ALMOXARIFADO, FISCAL, LOGÍSTICA",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 001",
                     "titulo":  "CONTROLE DE DOCUMENTOS E REGISTROS",
                     "ver":  "01",
                     "setor":  "VENDAS",
                     "cargos":  "ANALISTA ADM DE VENDAS SR, ANALISTA CONTABIL JR, ANALISTA CONTABIL SR, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE ATENDIMENTO I, ANALISTA DE ATENDIMENTO II, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE CUSTO PLENO, ANALISTA DE DESIGN JR, ANALISTA DE EXPORTACAO JR, ANALISTA DE INFRAESTRUTURA SENIOR, ANALISTA DE LOGISTICA JR, ANALISTA DE MARKETING DIGITAL, ANALISTA DE MARKETING JR, ANALISTA DE MERSHANDISING, ANALISTA DE PCP, ANALISTA DE QUALIDADE PLENO, ANALISTA DE RH JR, ANALISTA DE RH SR, ANALISTA DE SUPORTE JR, ANALISTA DE TESOURARIA JR, ANALISTA DE TRADE MKT JR, ANALISTA DESENVOLVEDOR JR, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ANALISTA FISCAL SR, ASSISTENTE ADM, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE ADMINISTRATIVO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE EXPORTACAO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE MARKETING DIGITAL, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE P\u0026D, ASSISTENTE DE PCP, ASSISTENTE DE RELACIONAMENTO E SAC, ASSISTENTE DE RH, ASSISTENTE DE TESOURARIA, ASSISTENTE FISCAL, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR ADM DE LOGISTICA, AUXILIAR ADM DE MANUTENCAO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR DE FATURAMENTO, AUXILIAR DE MANIPULAÇÃO, AUXILIAR DE TESOURARIA, AUXILIAR FISCAL, AUXILIAR OPERACIONAL, COMPRADOR JR, COMPRADOR PL, CONFERENTE, COORDENADOR INDUSTRIAL, COORDENADORA DE MKT DIGITAL, ELETRICISTA DE MANUTENÇÃO, ESTAGIARIA DE ASSUNTOS REGULATÓRIOS, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, GERENTE REGIONAL DE VENDAS, INSPETOR DE QUALIDADE, LÍDER DE LOGÍSTICA, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, MECANICO DE MANUTENCAO, MECÂNICO PREPARADOR DE MÁQUINA, MEIO OFICIAL DE MANUTENÇÃO ELETRICA, OFICIAL DE MANUTENCAO PREDIAL, OPERADOR DE EMPILHADEIRA, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR ADM DE VENDAS, SUPERVISOR DE MANUTENÇÃO, SUPERVISOR FISCAL, SUPERVISOR INDUSTRIAL, SUPERVISORA CONTABIL E CUSTOS, SUPERVISORA DE TESOURARIA E PLANEJAMENTO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CONTROLE DE DOCUMENTOS E REGISTROS | Setores: ALMOXARIFADO, DE, FINANCEIRO, FISCAL, INDUSTRIAL, LOGÍSTICA, MANIPULAÇÃO, MANUTENÇÃO, MARKETING, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade, RG, RH, SAC, SUPRIMENTOS, TI, TRADE, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 002",
                     "titulo":  "ASSINATURA E RUBRICA",
                     "ver":  "01",
                     "setor":  "VENDAS",
                     "cargos":  "ANALISTA ADM DE VENDAS SR, ANALISTA CONTABIL JR, ANALISTA CONTABIL SR, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE ATENDIMENTO I, ANALISTA DE ATENDIMENTO II, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE CUSTO PLENO, ANALISTA DE DESIGN JR, ANALISTA DE EXPORTACAO JR, ANALISTA DE INFRAESTRUTURA SENIOR, ANALISTA DE LOGISTICA JR, ANALISTA DE MARKETING DIGITAL, ANALISTA DE MARKETING JR, ANALISTA DE MERSHANDISING, ANALISTA DE PCP, ANALISTA DE QUALIDADE PLENO, ANALISTA DE RH JR, ANALISTA DE RH SR, ANALISTA DE SUPORTE JR, ANALISTA DE TESOURARIA JR, ANALISTA DE TRADE MKT JR, ANALISTA DESENVOLVEDOR JR, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ANALISTA FISCAL SR, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE ADMINISTRATIVO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE EXPORTACAO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE MARKETING DIGITAL, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE PCP, ASSISTENTE DE RELACIONAMENTO E SAC, ASSISTENTE DE RH, ASSISTENTE DE TESOURARIA, ASSISTENTE FISCAL, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR ADM DE LOGISTICA, AUXILIAR ADM DE MANUTENCAO, AUXILIAR ADM DE PRODUCAO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR DE FATURAMENTO, AUXILIAR DE MANIPULAÇÃO, AUXILIAR DE TESOURARIA, AUXILIAR FISCAL, AUXILIAR OPERACIONAL, COMPRADOR JR, COMPRADOR PL, CONFERENTE, COORDENADOR INDUSTRIAL, COORDENADORA DE MKT DIGITAL, ELETRICISTA DE MANUTENÇÃO, ESTAGIARIA DE ASSUNTOS REGULATÓRIOS, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, GERENTE REGIONAL DE VENDAS, INSPETOR DE QUALIDADE, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, MECANICO DE MANUTENCAO, MECÂNICO PREPARADOR DE MÁQUINA, MEIO OFICIAL DE MANUTENÇÃO ELETRICA, OFICIAL DE MANUTENCAO PREDIAL, OPERADOR AJUSTADOR I, OPERADOR DE EMPILHADEIRA, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR ADM DE VENDAS, SUPERVISOR DE MANUTENÇÃO, SUPERVISOR FISCAL, SUPERVISOR INDUSTRIAL, SUPERVISORA CONTABIL E CUSTOS, SUPERVISORA DE TESOURARIA E PLANEJAMENTO, SUPERVISORA DE TRADE MARKETING",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ASSINATURA E RUBRICA | Setores: ALMOXARIFADO, DE, FINANCEIRO, FISCAL, INDUSTRIAL, LOGÍSTICA, MANIPULAÇÃO, MANUTENÇÃO, MARKETING, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade, RG, RH, SAC, SUPRIMENTOS, TI, TRADE, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 003",
                     "titulo":  "TREINAMENTO E REGISTRO DE TREINAMENTO",
                     "ver":  "01",
                     "setor":  "VENDAS",
                     "cargos":  "ANALISTA ADM DE VENDAS SR, ANALISTA CONTABIL JR, ANALISTA CONTABIL SR, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE ATENDIMENTO I, ANALISTA DE ATENDIMENTO II, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE CUSTO PLENO, ANALISTA DE DESIGN JR, ANALISTA DE EXPORTACAO JR, ANALISTA DE INFRAESTRUTURA SENIOR, ANALISTA DE LOGISTICA JR, ANALISTA DE MARKETING DIGITAL, ANALISTA DE MARKETING JR, ANALISTA DE MERSHANDISING, ANALISTA DE PCP, ANALISTA DE QUALIDADE PLENO, ANALISTA DE RH JR, ANALISTA DE RH SR, ANALISTA DE SUPORTE JR, ANALISTA DE TESOURARIA JR, ANALISTA DE TRADE MKT JR, ANALISTA DESENVOLVEDOR JR, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ANALISTA FISCAL SR, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE ADMINISTRATIVO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE EXPORTACAO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE MARKETING DIGITAL, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE PCP, ASSISTENTE DE RELACIONAMENTO E SAC, ASSISTENTE DE RH, ASSISTENTE DE TESOURARIA, ASSISTENTE FISCAL, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR ADM DE LOGISTICA, AUXILIAR ADM DE MANUTENCAO, AUXILIAR ADM DE PRODUCAO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR DE FATURAMENTO, AUXILIAR DE MANIPULAÇÃO, AUXILIAR DE TESOURARIA, AUXILIAR FISCAL, AUXILIAR OPERACIONAL, COMPRADOR JR, COMPRADOR PL, CONFERENTE, COORDENADOR INDUSTRIAL, COORDENADORA DE MKT DIGITAL, ELETRICISTA DE MANUTENÇÃO, ESTAGIARIA DE ASSUNTOS REGULATÓRIOS, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, GERENTE REGIONAL DE VENDAS, INSPETOR DE QUALIDADE, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, MECANICO DE MANUTENCAO, MECÂNICO PREPARADOR DE MÁQUINA, MEIO OFICIAL DE MANUTENÇÃO ELETRICA, OFICIAL DE MANUTENCAO PREDIAL, OPERADOR AJUSTADOR I, OPERADOR DE EMPILHADEIRA, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR ADM DE VENDAS, SUPERVISOR DE MANUTENÇÃO, SUPERVISOR FISCAL, SUPERVISOR INDUSTRIAL, SUPERVISORA CONTABIL E CUSTOS, SUPERVISORA DE TESOURARIA E PLANEJAMENTO, SUPERVISORA DE TRADE MARKETING",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "TREINAMENTO E REGISTRO DE TREINAMENTO | Setores: ALMOXARIFADO, DE, FINANCEIRO, FISCAL, INDUSTRIAL, LOGÍSTICA, MANIPULAÇÃO, MANUTENÇÃO, MARKETING, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade, RG, RH, SAC, SUPRIMENTOS, TI, TRADE, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 005",
                     "titulo":  "CALIBRAÇÃO DE EQUIPAMENTOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MANUTENÇÃO, ANALISTA DE SUPRIMENTOS, ASSISTENDE ADM, ASSISTENDE DE DE, ASSISTENDE DE P\u0026D, ASSISTENTE ADM, ASSISTENTE DE QUALIDADE, ESTAGIÁRIA ADM, ESTAGIÁRIO, INSPETOR DE QUALIDADE, LÍDER DE MANIPULAÇÃO, PESADOR, PESQUISADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CALIBRAÇÃO DE EQUIPAMENTOS | Setores: ALMOXARIFADO, DE, INDUSTRIAL, MANIPULAÇÃO, MANUTENÇÃO, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 008",
                     "titulo":  "BOAS PRATICAS DE FABRICAÇÃO",
                     "ver":  "01",
                     "setor":  "VENDAS",
                     "cargos":  "ANALISTA ADM DE VENDAS SR, ANALISTA CONTABIL JR, ANALISTA CONTABIL SR, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE ATENDIMENTO I, ANALISTA DE ATENDIMENTO II, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE CUSTO PLENO, ANALISTA DE DESIGN JR, ANALISTA DE EXPORTACAO JR, ANALISTA DE INFRAESTRUTURA SENIOR, ANALISTA DE LOGISTICA JR, ANALISTA DE MARKETING JR, ANALISTA DE PCP, ANALISTA DE QUALIDADE PLENO, ANALISTA DE RH JR, ANALISTA DE RH SR, ANALISTA DE SUPORTE JR, ANALISTA DE TESOURARIA JR, ANALISTA DE TRADE MKT JR, ANALISTA DESENVOLVEDOR JR, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ANALISTA FISCAL SR, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE ADMINISTRATIVO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE EXPORTACAO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE PCP, ASSISTENTE DE RELACIONAMENTO E SAC, ASSISTENTE DE RH, ASSISTENTE DE TESOURARIA, ASSISTENTE FISCAL, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR ADM DE LOGISTICA, AUXILIAR ADM DE MANUTENCAO, AUXILIAR ADM DE PRODUCAO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR DE FATURAMENTO, AUXILIAR DE MANIPULAÇÃO, AUXILIAR DE TESOURARIA, AUXILIAR FISCAL, AUXILIAR OPERACIONAL, COMPRADOR JR, COMPRADOR PL, CONFERENTE, COORDENADOR INDUSTRIAL, COORDENADORA DE MKT DIGITAL, ELETRICISTA DE MANUTENÇÃO, ESTAGIARIA DE ASSUNTOS REGULATÓRIOS, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, GERENTE REGIONAL DE VENDAS, INSPETOR DE QUALIDADE, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, MECANICO DE MANUTENCAO, MECÂNICO PREPARADOR DE MÁQUINA, MEIO OFICIAL DE MANUTENÇÃO ELETRICA, OFICIAL DE MANUTENCAO PREDIAL, OPERADOR AJUSTADOR I, OPERADOR DE EMPILHADEIRA, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR ADM DE VENDAS, SUPERVISOR DE MANUTENÇÃO, SUPERVISOR FISCAL, SUPERVISOR INDUSTRIAL, SUPERVISORA CONTABIL E CUSTOS, SUPERVISORA DE TESOURARIA E PLANEJAMENTO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "BOAS PRATICAS DE FABRICAÇÃO | Setores: ALMOXARIFADO, DE, FISCAL, INDUSTRIAL, LOGÍSTICA, MANIPULAÇÃO, MANUTENÇÃO, MARKETING, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade, RG, RH, SAC, SUPRIMENTOS, TI, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 009",
                     "titulo":  "GESTÃO DE RESÍDUOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE ADM ALMOXARIFADO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE ADM MANUTENÇÃO, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE P\u0026D, AUXÍLIAR DE LIMPEZA, AUXILIAR OPERACIONAL, ESTAGIÁRIO, GERENTE DE LOGISTICA, INSPETOR DE QUALIDADE, LÍDER DE LIMPEZA, LÍDER DE LOGÍSTICA, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "GESTÃO DE RESÍDUOS | Setores: ALMOXARIFADO, DE, LIMPEZA, LOGÍSTICA, MANIPULAÇÃO, MANUTENÇÃO, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 010",
                     "titulo":  "GERENCIAMENTO E CONTROLE DE MUDANÇA",
                     "ver":  "01",
                     "setor":  "VENDAS",
                     "cargos":  "ANALISTA ADM DE VENDAS SR, ANALISTA CONTABIL JR, ANALISTA CONTABIL SR, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE ATENDIMENTO I, ANALISTA DE ATENDIMENTO II, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE CUSTO PLENO, ANALISTA DE DESIGN JR, ANALISTA DE EXPORTACAO JR, ANALISTA DE INFRAESTRUTURA SENIOR, ANALISTA DE LOGISTICA JR, ANALISTA DE MARKETING JR, ANALISTA DE PCP, ANALISTA DE QUALIDADE PLENO, ANALISTA DE RH JR, ANALISTA DE RH SR, ANALISTA DE SUPORTE JR, ANALISTA DE TESOURARIA JR, ANALISTA DE TRADE MKT JR, ANALISTA DESENVOLVEDOR JR, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ANALISTA FISCAL SR, ASSISTENTE ADMINISTRATIVO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE EXPORTACAO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE PCP, ASSISTENTE DE RELACIONAMENTO E SAC, ASSISTENTE DE TESOURARIA, ASSISTENTE FISCAL, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR ADM DE LOGISTICA, AUXILIAR ADM DE MANUTENCAO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR DE FATURAMENTO, AUXILIAR DE MANIPULAÇÃO, AUXILIAR DE TESOURARIA, AUXILIAR FISCAL, COMPRADOR JR, COMPRADOR PL, CONFERENTE, COORDENADOR INDUSTRIAL, COORDENADORA DE MKT DIGITAL, ESTAGIARIA DE ASSUNTOS REGULATÓRIOS, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, GERENTE REGIONAL DE VENDAS, INSPETOR DE QUALIDADE, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, OPERADOR DE EMPILHADEIRA, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR ADM DE VENDAS, SUPERVISOR DE MANUTENÇÃO, SUPERVISOR FISCAL, SUPERVISOR INDUSTRIAL, SUPERVISORA CONTABIL E CUSTOS, SUPERVISORA DE TESOURARIA E PLANEJAMENTO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "GERENCIAMENTO E CONTROLE DE MUDANÇA | Setores: ALMOXARIFADO, DE, FISCAL, INDUSTRIAL, LOGÍSTICA, MANIPULAÇÃO, MANUTENÇÃO, MARKETING, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade, RG, RH, SAC, SUPRIMENTOS, TI, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 011",
                     "titulo":  "QUALIFICAÇÃO DE FORNECEDORES E PRESTADORES DE SERVIÇO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA, ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE DESENVOLVIMENTO DE EMBALAGEM, COMPRADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "QUALIFICAÇÃO DE FORNECEDORES E PRESTADORES DE SERVIÇO | Setores: DE, FINANCEIRO, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 013",
                     "titulo":  "GERENCIAMENTO E TRATAMENTO DE NÃO CONFORMIDADE",
                     "ver":  "01",
                     "setor":  "VENDAS",
                     "cargos":  "ANALISTA ADM DE VENDAS SR, ANALISTA CONTABIL JR, ANALISTA CONTABIL SR, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE ATENDIMENTO I, ANALISTA DE ATENDIMENTO II, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE CUSTO PLENO, ANALISTA DE DESIGN JR, ANALISTA DE EXPORTACAO JR, ANALISTA DE INFRAESTRUTURA SENIOR, ANALISTA DE LABORATÓRIO, ANALISTA DE LOGISTICA JR, ANALISTA DE MARKETING JR, ANALISTA DE PCP, ANALISTA DE QUALIDADE PLENO, ANALISTA DE RH JR, ANALISTA DE RH SR, ANALISTA DE SUPORTE JR, ANALISTA DE TESOURARIA JR, ANALISTA DE TRADE MKT JR, ANALISTA DESENVOLVEDOR JR, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ANALISTA FISCAL SR, ASSISTENTE ADM, ASSISTENTE ADM ALMOXARIFADO, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE ADMINISTRATIVO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE ASSUNTOS REGULATÓRIOS, ASSISTENTE DE EXPORTACAO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE P\u0026D, ASSISTENTE DE PCP, ASSISTENTE DE RELACIONAMENTO E SAC, ASSISTENTE DE RH, ASSISTENTE DE TESOURARIA, ASSISTENTE FISCAL, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR ADM DE LOGISTICA, AUXILIAR ADM DE MANUTENCAO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR DE FATURAMENTO, AUXILIAR DE MANIPULAÇÃO, AUXILIAR DE PCP, AUXILIAR DE TESOURARIA, AUXILIAR FISCAL, COMPRADOR JR, COMPRADOR PL, CONFERENTE, COORDENADOR INDUSTRIAL, COORDENADORA DE MKT DIGITAL, ESTAGIARIA DE ASSUNTOS REGULATÓRIOS, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, GERENTE REGIONAL DE VENDAS, INSPETOR DE QUALIDADE, LÍDER DE LOGÍSTICA, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, OPERADOR DE EMPILHADEIRA, PESADOR I, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR ADM DE VENDAS, SUPERVISOR DE MANUTENÇÃO, SUPERVISOR FISCAL, SUPERVISOR INDUSTRIAL, SUPERVISORA CONTABIL E CUSTOS, SUPERVISORA DE TESOURARIA E PLANEJAMENTO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "GERENCIAMENTO E TRATAMENTO DE NÃO CONFORMIDADE | Setores: ALMOXARIFADO, DE, FISCAL, INDUSTRIAL, LOGÍSTICA, MANIPULAÇÃO, MANUTENÇÃO, MARKETING, P\u0026D, PCP, PESAGEM, PRODUÇÃO, Qualidade, RG, RH, SAC, SUPRIMENTOS, TI, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 016",
                     "titulo":  "REGISTRO DE ANÁLISE DE ÁGUA SISÁGUA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DE QUALIDADE, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "REGISTRO DE ANÁLISE DE ÁGUA SISÁGUA | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 017",
                     "titulo":  "CONTROLE DE TEMPERATURA E UMIDADE",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE ADM DE LOGISTICA, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE MICROBIOLOGIA, AUX ADM DE ALMOXARIFADO E LOGÍSTICA, AUXILIAR DE ALMOXARIFADO E LOGISTICA, ESTAGIÁRIO, GERENTE DE DP, GERENTE DE QUALIDADE, INSPETOR DE QUALIDADE, PESADOR, PESQUISADOR JÚNIOR, PESQUISADOR PLENO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CONTROLE DE TEMPERATURA E UMIDADE | Setores: ALMOXARIFADO, DE, LOGÍSTICA, P\u0026D, PESAGEM, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 022",
                     "titulo":  "CONTROLE DE PRAGAS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE RH, ASSISTENTE DE QUALIDADE (GQ), ESTAGIÁRIO, GERENTE DE RH",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CONTROLE DE PRAGAS | Setores: Qualidade, RH",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 023",
                     "titulo":  "VERIFICAÇÃO DIÁRIA DE BALANÇA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE (embalagem), ANALISTA DE LABORATÓRIO, ANALISTA DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DA QUALIDADE, ASSISTENTE DE ADM MANUTENÇÃO, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE DE P\u0026D, ESTAGIÁRIO, INSPETOR DE QUALIDADE, LÍDER DE PRODUÇÃO, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "VERIFICAÇÃO DIÁRIA DE BALANÇA | Setores: DE, MANUTENÇÃO, P\u0026D, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 025",
                     "titulo":  "CADASTRO TÉCNICO FEDERAL DE ATIVIDADES POTENCIALMENTE POLUIDORAS E UTILIZADORAS DE RECURSOS AMBIENTAIS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE PCP, ASSISTENTE DE PCP, ASSISTENTE DE QUALIDADE (GQ), AUXILIAR DE PCP, ESTAGIÁRIO, SECRETÁRIA, SUPERVISORA D VENDAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CADASTRO TÉCNICO FEDERAL DE ATIVIDADES POTENCIALMENTE POLUIDORAS E UTILIZADORAS DE RECURSOS AMBIENTAIS | Setores: DIRETORIA, PCP, Qualidade, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 026",
                     "titulo":  "DOCUMENTAÇÃO E LIBERAÇÃO DE PRODUTO ACABADO",
                     "ver":  "01",
                     "setor":  "PCP",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE PCP, ASSISTENTE DA QUALIDADE, ASSISTENTE DE ALMOXARIFADO, ASSISTENTE DE PCP, AUXILIAR DE ALMOXARIFADO, AUXILIAR DE PCP, ESTAGIÁRIO, INSPETOR DE QUALIDADE, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, OPERADOR, PESADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "DOCUMENTAÇÃO E LIBERAÇÃO DE PRODUTO ACABADO | Setores: ALMOXARIFADO, MANIPULAÇÃO, PCP, PESAGEM, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 030",
                     "titulo":  "CONTROLE DE PAGAMENTOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DE QUALIDADE, AUXILIAR FISCAL, COMPRADOR, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CONTROLE DE PAGAMENTOS | Setores: FINANCEIRO, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "GQ 031",
                     "titulo":  "GERENCIAMENTO E ELABORAÇÃO DE DOCUMENTOS DE VALIDAÇÃO E QUALIFICAÇÃO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE VALIDAÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "GERENCIAMENTO E ELABORAÇÃO DE DOCUMENTOS DE VALIDAÇÃO E QUALIFICAÇÃO | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MA 001",
                     "titulo":  "LOGÍSTICA REVERSA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE DESENVOLVIMENTO DE EMBALAGEM, ASSISTENTE DE DESENVOLVIMENTO DE EMBALAGEM, SECRETÁRIA, SUPERVISORA DE VENDAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LOGÍSTICA REVERSA | Setores: DE, DIRETORIA, Qualidade, VENDAS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 001",
                     "titulo":  "MONITORAMENTO AMBIENTAL",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MICROBIOLOGIA, ASSISTENTE DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "MONITORAMENTO AMBIENTAL | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 002",
                     "titulo":  "LAVAGEM E PREPARO DE MATERIAIS - MICROBIOLOGIA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, GERENTE DE QUALIDADE",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LAVAGEM E PREPARO DE MATERIAIS - MICROBIOLOGIA | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 004",
                     "titulo":  "FLUXO DE ACESSO PARA O CONTROLE DE QUALIDADE MICROBIOLÓGICO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, LÍDER DE LIMPEZA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "FLUXO DE ACESSO PARA O CONTROLE DE QUALIDADE MICROBIOLÓGICO | Setores: LIMPEZA, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 005",
                     "titulo":  "LIMPEZA DO LABOARTÓRIO - MICROBIOLOGIA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, GERENTE DE QUALIDADE",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA DO LABOARTÓRIO - MICROBIOLOGIA | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 006",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO CABINE DE SEGURANÇA BIOLOGICA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, GERENTE DE QUALIDADE, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO CABINE DE SEGURANÇA BIOLOGICA | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 007",
                     "titulo":  "LIMEPEZA E UTILIZAÇÃO DA BALANÇA - MICROBIOLOGIA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE MANUTENÇÃO, ESTAGIÁRIO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMEPEZA E UTILIZAÇÃO DA BALANÇA - MICROBIOLOGIA | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 008",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO VORTEX",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, GERENTE DE QUALIDADE",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO VORTEX | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 010",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DOS REFRIGERADORES",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE MANUTENÇÃO, ESTAGIÁRIO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DOS REFRIGERADORES | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 011",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DO CONTADOR DE COLÔNIAS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DO CONTADOR DE COLÔNIAS | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 012",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO BANHO MARIA  - MICROBIOLOGIA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO BANHO MARIA  - MICROBIOLOGIA | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 013",
                     "titulo":  "PREPARO DE SOLUÇÃO E MEIO DE CULTURA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE MICROBIOLOGIA, COMPRADOR JR, COMPRADOR PL, ESTAGIÁRIO, GERENTE DE QUALIDADE, GERENTE DE SUPRIMENTOS, PESADOR I, PESADOR II",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PREPARO DE SOLUÇÃO E MEIO DE CULTURA | Setores: PESAGEM, Qualidade, SUPRIMENTOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 014",
                     "titulo":  "RECEBIMENTO, ANÁLISE E LEITURA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, GERENTE DE QUALIDADE, PESQUISADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "RECEBIMENTO, ANÁLISE E LEITURA | Setores: P\u0026D, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 015",
                     "titulo":  "ESTUFA DE INCUBAÇÃO BACTERIOLÓGICA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, GERENTE DE QUALIDADE, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ESTUFA DE INCUBAÇÃO BACTERIOLÓGICA | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 016",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO PHMETRO QUIMIS Q400AS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE MICROBIOLOGIA, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO PHMETRO QUIMIS Q400AS | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 017",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO DA SELADORA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO, GERENTE DE QUALIDADE, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO DA SELADORA | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 020",
                     "titulo":  "PROMOÇÃO DE CRESCIMENTO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PROMOÇÃO DE CRESCIMENTO | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 021",
                     "titulo":  "TESTE DE EFICÁCIA ANTIMICROBIANA CHALLANGE TEST",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ASSISTENTE DE MICROBIOLOGIA, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "TESTE DE EFICÁCIA ANTIMICROBIANA CHALLANGE TEST | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MB 022",
                     "titulo":  "LIMPEZA E UTILIZAÇÃO AGITADOR MAGNÉTICO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DA QUALIDADE, ASSISTENTE DE MICROBIOLOGIA, ASSISTENTE MANUTENÇÃO, ESTAGIÁRIO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E UTILIZAÇÃO AGITADOR MAGNÉTICO | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MD 001",
                     "titulo":  "GERENCIAMENTO DE REDES SOCIAIS",
                     "ver":  "01",
                     "setor":  "MARKETING",
                     "cargos":  "ANALISTA DE RH, ANALISTA DE SAC, ANALISTA DE TI, ASSISTENTE DE MARKETING DIGITAL, ASSISTENTE DE RH, ASSISTENTE DE SAC, ASSISTENTE DE TI, COORDENADORA DE MD, SUPERVISORA DE RH",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "GERENCIAMENTO DE REDES SOCIAIS | Setores: MARKETING, RH, SAC, TI",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MGQ",
                     "titulo":  "MANUAL GARANTIA DA QUALIDADE",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE QUALIDADE PLENO, ASSISTENTE DA QUALIDADE, ESTAGIÁRIO, GERENTE DE QUALIDADE, INSPETOR DE QUALIDADE",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "MANUAL GARANTIA DA QUALIDADE | Setores: Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 001",
                     "titulo":  "PROCESSOS ROTINEIROS DA MANUTENÇÃO",
                     "ver":  "01",
                     "setor":  "MANUTENÇÃO",
                     "cargos":  "AJUSTADOR MECÂNICO, ELETRICISTA, LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR DE UTILIDADES, PREPARADOR DE MÁQUINAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PROCESSOS ROTINEIROS DA MANUTENÇÃO | Setores: MANUTENÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 002",
                     "titulo":  "LIMPEZA E MANUTENÇÃO DOS BEBEDOUROS",
                     "ver":  "01",
                     "setor":  "MANUTENÇÃO",
                     "cargos":  "ASSISTENTE MANUTENÇÃO, OPERADOR DE UTILIDADES, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E MANUTENÇÃO DOS BEBEDOUROS | Setores: MANUTENÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 003",
                     "titulo":  "MANUTENÇÃO CORRETIVA E PREVENTIVA",
                     "ver":  "01",
                     "setor":  "MANUTENÇÃO",
                     "cargos":  "AJUSTADOR MECÂNICO, ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE MANUTENÇÃO, ELETRICISTA, MECANICO DE MANUTENCAO, MEIO OFICIAL DE MANUTENÇÃO ELETRICA, OFICIAL DE MANUTENCAO PREDIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "MANUTENÇÃO CORRETIVA E PREVENTIVA | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 004",
                     "titulo":  "OPERAÇÃO DA CALDEIRA",
                     "ver":  "01",
                     "setor":  "MANUTENÇÃO",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE RH, LÍDER DA MANUTENÇÃO, MECÂNICO, OPERADOR DE UTILIDADES, SUEPERVISORA DE RH",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA CALDEIRA | Setores: MANUTENÇÃO, Qualidade, RH",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 005",
                     "titulo":  "PRODUÇÃO E OPERAÇÃO DO SISTEMA DE ÁGUA DESMINERALIZADA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MICROBIOLOGIA, ANALISTA DE PCP, ANALISTA DE VALIDAÇÃO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE PCP, ESTAGIÁRIO, MECÂNICO DE MANUTENÇÃO, PESADOR, SUPERVISORA DE PCP",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PRODUÇÃO E OPERAÇÃO DO SISTEMA DE ÁGUA DESMINERALIZADA | Setores: MANUTENÇÃO, PCP, PESAGEM, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 006",
                     "titulo":  "LIMPEZA E SANITIZAÇÃO DO SISTEMA DE ABASTECIMENTO DE ÁGUA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, AUXILIAR DE LABORATÓRIO, AUXILIAR DE MANIPULAÇÃO, LÍDER DE MANIPULAÇÃO, PESADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E SANITIZAÇÃO DO SISTEMA DE ABASTECIMENTO DE ÁGUA | Setores: INDUSTRIAL, MANIPULAÇÃO, PESAGEM, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 007",
                     "titulo":  "PRODUÇÃO DE ÁGUA POTÁVEL E ÁGUA DE PROCESSO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MICROBIOLOGIA, ANALISTA DE PCP, ANALISTA DE VALIDAÇÃO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE PCP, ESTAGIÁRIO, OPERADOR DE UTILIDADES, PESADOR, SUPERVISORA DE PCP",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PRODUÇÃO DE ÁGUA POTÁVEL E ÁGUA DE PROCESSO | Setores: MANUTENÇÃO, PCP, PESAGEM, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 008",
                     "titulo":  "MANUTENÇÃO DO SISTEMA DE TRATAMENTO DE ÁGUA",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MICROBIOLOGIA, ANALISTA DE VALIDAÇÃO, ASSISTENTE DE QUALIDADE, ESTAGIÁRIO, MECÂNICO, OPERADOR DE UTILIDADES, PREPARADOR DE MÁQUINA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "MANUTENÇÃO DO SISTEMA DE TRATAMENTO DE ÁGUA | Setores: MANUTENÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 011",
                     "titulo":  "LIMPEZA DE AR CONDICIONADO",
                     "ver":  "01",
                     "setor":  "MANUTENÇÃO",
                     "cargos":  "AJUSTADOR MECÂNICO, ELETRICISTA, LÍDER DE MANUTENÇÃO, MECÂNICO, OFICIAL DE MANUTENÇÃO PREDIAL, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA DE AR CONDICIONADO | Setores: MANUTENÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MN 012",
                     "titulo":  "OPERAÇÃO DOS GERADORES",
                     "ver":  "01",
                     "setor":  "MANUTENÇÃO",
                     "cargos":  "ELETRICISTA, LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR DE UTILIDADES",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DOS GERADORES | Setores: MANUTENÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MP 002",
                     "titulo":  "LIMPEZA E SANITIZAÇÃO DOS REATORES",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE DA QUALIDADE, ASSISTENTE DE ADM MANUTENÇÃO, AUXILIAR DE MANIPULAÇÃO, ESTAGIÁRIO, LÍDER DE MANIPULAÇÃO, MANIPULADOR, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E SANITIZAÇÃO DOS REATORES | Setores: MANIPULAÇÃO, MANUTENÇÃO, Qualidade, TRANSFERÊNCIA",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MP 004",
                     "titulo":  "SISTEMA DE LIMPEZA - PREPARO DE DETERGENTE E SANITIZANTE",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE MICROBIOLOGIA, ANALISTA DE VALIDAÇÃO, AUXILIAR DE MANIPULAÇÃO, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, OPERADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "SISTEMA DE LIMPEZA - PREPARO DE DETERGENTE E SANITIZANTE | Setores: MANIPULAÇÃO, PRODUÇÃO, Qualidade, TRANFERÊNCIA",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MP 005",
                     "titulo":  "AMOSTRAGEM, MANIPULAÇÃO E TRANSFERÊNCIA DE PRODUTO SEMIACABADO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE ADM ALMOXARIFADO, ASSISTENTE DA QUALIDADE, AUXILIAR DE MANIPULAÇÃO, ESTAGIÁRIO, LÍDER DE MANIPULAÇÃO, MANIPULADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "AMOSTRAGEM, MANIPULAÇÃO E TRANSFERÊNCIA DE PRODUTO SEMIACABADO | Setores: ALMOXARIFADO, MANIPULAÇÃO, Qualidade, TRANSFERÊNCIA",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "MP 006",
                     "titulo":  "LIMPEZA E SANITIZAÇÃO DOS UTENSÍLIOS DE PESAGEM, MANIPULAÇÃO E ENVASE",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "AUXILIAR ADM DE PRODUCAO, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, PESADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E SANITIZAÇÃO DOS UTENSÍLIOS DE PESAGEM, MANIPULAÇÃO E ENVASE | Setores: MANIPULAÇÃO, PESAGEM, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PC 002",
                     "titulo":  "MOVIMENTAÇÃO DE ORDEM DE PRODUÇÃO E ESTOQUE",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ASSISTENTE DE LOGÍSTICA, ASSISTENTE DE QUALIDADE (GQ), AUXILIAR DE ALMOXARIFADO, LÍDER DE MANIPULAÇÃO, LÍDER DE PRODUÇÃO, MANIPULADOR, OPERADOR, PESADOR I, PESADOR II",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "MOVIMENTAÇÃO DE ORDEM DE PRODUÇÃO E ESTOQUE | Setores: ALMOXARIFADO, ENVASE, MANIPULAÇÃO, PESAGEM, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PC 003",
                     "titulo":  "EMISSÃO E ENCERRAMENTO DE ORDENS DE PRODUÇÃO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE PCP, ASSISTENTE ADM ALMOXARIFADO, ASSISTENTE DE PCP, ASSISTENTE DE QUALIDADE (GQ), AUXILIAR ADM DE PRODUCAO, AUXILIAR DE ALMOXARIFADO E LOGISTICA, AUXILIAR DE PCP, LÍDER DE PRODUÇÃO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "EMISSÃO E ENCERRAMENTO DE ORDENS DE PRODUÇÃO | Setores: ALMOXARIFADO, INDUSTRIAL, PCP, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PC 004",
                     "titulo":  "CRIAÇÃO DE ROTEIRO",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE MANUTENÇÃO, ASSISTENTE DE ADM MANUTENÇÃO, ASSISTENTE DE P\u0026D, ASSISTENTE DE QUALIDADE (GQ), AUXILIAR ADM DE PRODUCAO, LÍDER DE MANIPULAÇÃO, PESADOR II, PESQUISADOR JÚNIOR, PESQUISADOR PLENO, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CRIAÇÃO DE ROTEIRO | Setores: INDUSTRIAL, MANIPULAÇÃO, MANUTENÇÃO, P\u0026D, PESAGEM, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PE 001",
                     "titulo":  "LIMPEZA DAS BALANÇAS DA ÁREA DE PESAGEM",
                     "ver":  "01",
                     "setor":  "MANIPULAÇÃO",
                     "cargos":  "LÍDER DE MANIPULAÇÃO, MANIPULADOR, PESADOR I, PESADOR II",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA DAS BALANÇAS DA ÁREA DE PESAGEM | Setores: MANIPULAÇÃO, PESAGEM",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PE 002",
                     "titulo":  "PROCESSO DE PESAGEM DE MATÉRIAS PRIMAS",
                     "ver":  "01",
                     "setor":  "MANIPULAÇÃO",
                     "cargos":  "LÍDER DE MANIPULAÇÃO, MANIPULADOR, PESADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "PROCESSO DE PESAGEM DE MATÉRIAS PRIMAS | Setores: MANIPULAÇÃO, PESAGEM",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 005",
                     "titulo":  "UTILIZAÇÃO E LIMPEZA DAS BALANÇAS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE MANUTENÇÃO, ASSISTENTE DE QUALIDADE (GQ), LÍDER DE PRODUÇÃO, SUPERVISOR DE MANUTENÇÃO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "UTILIZAÇÃO E LIMPEZA DAS BALANÇAS | Setores: MANUTENÇÃO, PRODUÇÃO, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 007",
                     "titulo":  "OPERAÇÃO DA MÁQUINA DE IMPRESSÃO - FOX JET E INK JET",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA DE IMPRESSÃO - FOX JET E INK JET | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 011",
                     "titulo":  "OPERAÇÃO DE MÁQUINA CODIFLEX",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DE MÁQUINA CODIFLEX | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 013",
                     "titulo":  "OPERAÇÃO DA MÁQUINA LLS-68",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA LLS-68 | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 016",
                     "titulo":  "OPERAÇÃO DA MÁQUINA PRYMAXX I",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA PRYMAXX I | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 017",
                     "titulo":  "OPERAÇÃO DA MÁQUINA PRYMAXX II",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "AJUSTADOR MECÂNICO, ELETRICISTA, LÍDER DE MANUTENÇÃO, LÍDER DE PRODUÇÃO, MECÂNICO, OPERADOR, PREPARADOR DE MÁQUINA, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA PRYMAXX II | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 021",
                     "titulo":  "OPERAÇÃO DA MÁQUINA QUALITY S/A",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "MECÂNICO, OPERADOR, PREPARADOR DE MÁQUINA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA QUALITY S/A | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 023",
                     "titulo":  "OPERAÇÃO DA MÁQUINA TECMAR I",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA TECMAR I | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 024",
                     "titulo":  "OPERAÇÃO DA MÁQUINA TECMAR II",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA TECMAR II | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "PR 025",
                     "titulo":  "OPERAÇÃO DA MÁQUINA RAUMAK",
                     "ver":  "01",
                     "setor":  "PRODUÇÃO",
                     "cargos":  "LÍDER DE MANUTENÇÃO, MECÂNICO, OPERADOR, SUPERVISOR INDUSTRIAL",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "OPERAÇÃO DA MÁQUINA RAUMAK | Setores: MANUTENÇÃO, PRODUÇÃO",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "RG 001",
                     "titulo":  "ASSUNTOS REGULATORIOS",
                     "ver":  "01",
                     "setor":  "RG",
                     "cargos":  "ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE MARKETING JR, COORDENADORA DE MKT DIGITAL, ESTAGIARIA DE ASSUNTOS REGULATÓRIOS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ASSUNTOS REGULATORIOS | Setores: MARKETING, RG",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "RH 003",
                     "titulo":  "LIMPEZA E CONSERVAÇÃO PREDIAL",
                     "ver":  "01",
                     "setor":  "RH",
                     "cargos":  "ANALISTA DE RH JR, ANALISTA DE RH SR, ASSISTENTE ADMINISTRATIVO, ASSISTENTE DE RH",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "LIMPEZA E CONSERVAÇÃO PREDIAL | Setores: RH",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "RH 010",
                     "titulo":  "RECRUTAMENTO E SELEÇÃO",
                     "ver":  "01",
                     "setor":  "RH",
                     "cargos":  "ANALISTA DE RH, SUPERVISORA DE RH",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "RECRUTAMENTO E SELEÇÃO | Setores: RH",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "RH 014",
                     "titulo":  "QUALIDADE DE VIDA",
                     "ver":  "01",
                     "setor":  "RECEPÇÃO",
                     "cargos":  "ANALISTA DE RH, RECEPCIONISTA",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "QUALIDADE DE VIDA | Setores: RECEPÇÃO, RH",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "RH 020",
                     "titulo":  "CANAL DENÚNCIA",
                     "ver":  "01",
                     "setor":  "RH",
                     "cargos":  "ANALISTA DE RH, AUXILIAR ADM, SUPERVISORA RH",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CANAL DENÚNCIA | Setores: RH",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "SC 001",
                     "titulo":  "ATENDIMENTO AO CONSUMIDOR",
                     "ver":  "01",
                     "setor":  "SAC",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE ASSUNTOS REGULATÓRIOS, ANALISTA DE LABORATÓRIO, ANALISTA DE MARKETING, ANALISTA DE SAC, ASSISTENTE DE ASSUNTOS REGULATÓRIOS, ASSISTENTE DE MARKETING, COORDENADORA DE MARKETING, ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ATENDIMENTO AO CONSUMIDOR | Setores: MARKETING, Qualidade, REGULATÓRIOS, SAC",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 001",
                     "titulo":  "RECEBIMENTO, ARMAZENAMENTO E MANUSEIO DE PRODUTOS QUÍMICOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE CONTROLE DE QUALIDADE, ANALISTA DE LABORATÓRIO, ASSISTENTE ADM, ASSISTENTE DE QUALIDADE, AUXILIAR DE ALMOXARIFADO, ESTAGIÁRIO, LÍDER DE MANIPULAÇÃO, MANIPULADOR, OPERADOR DE EMPILHADEIRA, PESADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "RECEBIMENTO, ARMAZENAMENTO E MANUSEIO DE PRODUTOS QUÍMICOS | Setores: ALMOXARIFADO, MANIPULAÇÃO, P\u0026D, PESAGEM, Qualidade",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 003",
                     "titulo":  "CONTROLE DE EPI E PERIODICIDADE DE TROCA",
                     "ver":  "01",
                     "setor":  "TODOS",
                     "cargos":  "TODAS AS ÁREAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CONTROLE DE EPI E PERIODICIDADE DE TROCA | Setores: TODOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 004",
                     "titulo":  "BRIGADA DE INCÊNDIO",
                     "ver":  "01",
                     "setor":  "TODOS",
                     "cargos":  "TI",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "BRIGADA DE INCÊNDIO | Setores: TODOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 005",
                     "titulo":  "COMISSÃO INTERNA DE PREVENÇÃO DE ACIDENTES E ASSÉDIO",
                     "ver":  "01",
                     "setor":  "TODOS",
                     "cargos":  "TODAS AS ÁREAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "COMISSÃO INTERNA DE PREVENÇÃO DE ACIDENTES E ASSÉDIO | Setores: TODOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 006",
                     "titulo":  "REGISTRO E INVESTIGAÇÃO DE ACIDENTES",
                     "ver":  "01",
                     "setor":  "TODOS",
                     "cargos":  "TODAS AS ÁREAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "REGISTRO E INVESTIGAÇÃO DE ACIDENTES | Setores: TODOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 010",
                     "titulo":  "CONTROLE DE ACESSO À ÁREA DE CORROSIVOS E INFLAMÁVEIS",
                     "ver":  "01",
                     "setor":  "MANIPULAÇÃO",
                     "cargos":  "AUXILIAR DE MANIPULAÇÃO, LÍDE DE MANIPULAÇÃO, MANIPULADOR, OPERADOR DE EMPILHADEIRA, OPERADOR DE UTILIDADES, PESADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CONTROLE DE ACESSO À ÁREA DE CORROSIVOS E INFLAMÁVEIS | Setores: ALMOXARIFADO, MANIPULAÇÃO, MANUTENÇÃO, PESAGEM, TRANSFERÊNCIA",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 011",
                     "titulo":  "ORIENTAÇÕES DE SEGURANÇA PARA ACESSO ÀS ÁREAS",
                     "ver":  "01",
                     "setor":  "TODOS",
                     "cargos":  "TODAS AS ÁREAS",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "ORIENTAÇÕES DE SEGURANÇA PARA ACESSO ÀS ÁREAS | Setores: TODOS",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "ST 012",
                     "titulo":  "CHUVEIRO DE EMERGÊNCIA E LAVA OLHOS",
                     "ver":  "01",
                     "setor":  "Qualidade",
                     "cargos":  "ANALISTA DA GARANTIA DA QUALIDADE, ANALISTA DE LABORATÓRIO, ANALISTA DE MICROBIOLOGIA, ASSISTENTE DE LABORATÓRIO, ASSISTENTE DE P\u0026D, AUXILIAR DE MANIPULAÇÃO, ESTAGIÁRIO, LÍDER DE ALMOXARIFADO/ LOGÍSITCA, LÍDER DE MANIPULAÇÃO, LÍDER DE MANUTENÇÃO, MANIPULADOR, OPERADOR DE EMPILHADEIRA, PESADOR, PESQUISADOR",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "CHUVEIRO DE EMERGÊNCIA E LAVA OLHOS | Setores: ALMOXARIFADO, MANIPULAÇÃO, MANUTENÇÃO, P\u0026D, PESAGEM, Qualidade, TRANSFERÊNCIA",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 },
                 {
                     "cod":  "TI 001",
                     "titulo":  "SISTEMA HELPDESK",
                     "ver":  "01",
                     "setor":  "SAC",
                     "cargos":  "ESTAGIÁRIO",
                     "validade":  "-",
                     "status":  "Vigente",
                     "desc":  "SISTEMA HELPDESK | Setores: SAC",
                     "origem":  "Planilha Pasta1_formatada.xlsx"
                 }
             ],
    "treinamentos":  [
                         {
                             "colab":  "Carlos Silva",
                             "pop":  "AL 001",
                             "setor":  "Qualidade",
                             "data":  "05/05/2026",
                             "evid":  "Lista de presença",
                             "status":  "Concluído"
                         },
                         {
                             "colab":  "Maria Lima",
                             "pop":  "AL 002",
                             "setor":  "ALMOXARIFADO",
                             "data":  "-",
                             "evid":  "-",
                             "status":  "Agendado"
                         }
                     ],
    "colaboradores":  [
                          {
                              "nome":  "Carlos Silva",
                              "cargo":  "Operador",
                              "setor":  "ALMOXARIFADO",
                              "obrig": 6,
                              "conc":  4,
                              "pend":  2
                          },
                          {
                              "nome":  "Maria Lima",
                              "cargo":  "Analista",
                              "setor":  "DE",
                              "obrig": 8,
                              "conc":  5,
                              "pend":  3
                          }
                      ],
    "cargos":  [
                   {
                       "cargo":  "AJUSTADOR MECÂNICO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  4,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA",
                       "setor":  "FINANCEIRO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA ADM DE VENDAS SR",
                       "setor":  "VENDAS",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA CONTABIL JR",
                       "setor":  "FISCAL",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA CONTABIL SR",
                       "setor":  "FISCAL",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DA GARANTIA DA QUALIDADE",
                       "setor":  "QUALIDADE",
                       "pops":  76,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE ASSUNTOS REGULATÓRIOS",
                       "setor":  "REGULATÓRIOS",
                       "pops":  9,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE ATENDIMENTO I",
                       "setor":  "SAC",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE ATENDIMENTO II",
                       "setor":  "SAC",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE CONTROLE DE QUALIDADE",
                       "setor":  "QUALIDADE",
                       "pops":  26,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE CONTROLE DE QUALIDADE (embalagem)",
                       "setor":  "Qualidade",
                       "pops":  13,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE CUSTO PLENO",
                       "setor":  "FISCAL",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE DESENVOLVIMENTO DE EMBALAGEM",
                       "setor":  "DE",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE DESIGN JR",
                       "setor":  "MARKETING",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE EXPORTACAO JR",
                       "setor":  "VENDAS",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE INFRAESTRUTURA SENIOR",
                       "setor":  "TI",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE LABORATÓRIO",
                       "setor":  "QUALIDADE",
                       "pops":  48,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE LOGÍSTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE LOGISTICA JR",
                       "setor":  "ALMOXARIFADO",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE MANUTENÇÃO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE MARKETING",
                       "setor":  "MARKETING",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE MARKETING DIGITAL",
                       "setor":  "MARKETING",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE MARKETING JR",
                       "setor":  "MARKETING",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE MERSHANDISING",
                       "setor":  "TRADE",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE MICROBILOGIA",
                       "setor":  "QUALIDADE",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE MICROBIOLOGIA",
                       "setor":  "QUALIDADE",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE PCP",
                       "setor":  "PCP",
                       "pops":  18,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE QUALIDADE PLENO",
                       "setor":  "QUALIDADE",
                       "pops":  20,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE RH",
                       "setor":  "RH",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE RH JR",
                       "setor":  "RH",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE RH SR",
                       "setor":  "RH",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE SAC",
                       "setor":  "SAC",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE SUPORTE JR",
                       "setor":  "TI",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE SUPRIMENTOS",
                       "setor":  "SUPRIMENTOS",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE TESOURARIA JR",
                       "setor":  "FISCAL",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE TI",
                       "setor":  "TI",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE TRADE MKT JR",
                       "setor":  "MARKETING",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DE VALIDAÇÃO",
                       "setor":  "QUALIDADE",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DESENVOLVEDOR JR",
                       "setor":  "TI",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA DESENVOLVIMENTO DE EMBALAGEM",
                       "setor":  "DE",
                       "pops":  17,
                       "colab":  0
                   },
                   {
                       "cargo":  "ANALISTA FISCAL SR",
                       "setor":  "FISCAL",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENDE ADM",
                       "setor":  "ALMOXARIFADO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENDE DE DE",
                       "setor":  "DE",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENDE DE P\u0026D",
                       "setor":  "P\u0026D",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE ADM",
                       "setor":  "PRODUÇÃO",
                       "pops":  4,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE ADM ALMOXARIFADO",
                       "setor":  "ALMOXARIFADO",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE ADM DE LOGISTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  9,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE ADMINISTRATIVO",
                       "setor":  "RH",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DA QUALIDADE",
                       "setor":  "QUALIDADE",
                       "pops":  53,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE ADM MANUTENÇÃO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  4,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE ALMOXARIFADO",
                       "setor":  "ALMOXARIFADO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE ASSUNTOS REGULATÓRIOS",
                       "setor":  "REGULATÓRIOS",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE DESENVOLVIMENTO DE EMBALAGEM",
                       "setor":  "DE",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE DESENVOLVIMENTO DE EMBALAGENS",
                       "setor":  "DE",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE EXPORTACAO",
                       "setor":  "VENDAS",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE FINANCEIRO",
                       "setor":  "FINANCEIRO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE LABORATÓRIO",
                       "setor":  "QUALIDADE",
                       "pops":  16,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE LOGÍSTICA",
                       "setor":  "ALMOXARIFADO",
                       "pops":  10,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE MARKETING",
                       "setor":  "MARKETING",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE MARKETING DIGITAL",
                       "setor":  "MARKETING",
                       "pops":  4,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE MICROBIOLOGIA",
                       "setor":  "QUALIDADE",
                       "pops":  29,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE P\u0026D",
                       "setor":  "P\u0026D",
                       "pops":  22,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE PCP",
                       "setor":  "PCP",
                       "pops":  18,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE QUALIDADE",
                       "setor":  "QUALIDADE",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE QUALIDADE (GQ)",
                       "setor":  "QUALIDADE",
                       "pops":  10,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE RELACIONAMENTO E SAC",
                       "setor":  "MARKETING",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE RH",
                       "setor":  "RH",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE SAC",
                       "setor":  "SAC",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE TESOURARIA",
                       "setor":  "FISCAL",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE DE TI",
                       "setor":  "TI",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE FISCAL",
                       "setor":  "FISCAL",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "ASSISTENTE MANUTENÇÃO",
                       "setor":  "QUALIDADE",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUX ADM DE ALMOXARIFADO E LOGÍSTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  9,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR ADM",
                       "setor":  "RH",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXÍLIAR ADM ALMOXARIFADO",
                       "setor":  "ALMOXARIFADO",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR ADM DE LOGISTICA",
                       "setor":  "VENDAS",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR ADM DE MANUTENCAO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR ADM DE PRODUCAO",
                       "setor":  "PRODUÇÃO",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE ALMOXARIFADO",
                       "setor":  "ALMOXARIFADO",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE ALMOXARIFADO E LOGISTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  11,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE FATURAMENTO",
                       "setor":  "FISCAL",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE LABORATÓRIO",
                       "setor":  "QUALIDADE",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXÍLIAR DE LIMPEZA",
                       "setor":  "LIMPEZA",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE LOGÍSTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE MANIPULAÇÃO",
                       "setor":  "MANIPULAÇÃO",
                       "pops":  14,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE PCP",
                       "setor":  "PCP",
                       "pops":  9,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR DE TESOURARIA",
                       "setor":  "FISCAL",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR FISCAL",
                       "setor":  "FINANCEIRO",
                       "pops":  9,
                       "colab":  0
                   },
                   {
                       "cargo":  "AUXILIAR OPERACIONAL",
                       "setor":  "PRODUÇÃO",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "COMPRADOR",
                       "setor":  "SUPRIMENTOS",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "COMPRADOR JR",
                       "setor":  "SUPRIMENTOS",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "COMPRADOR PL",
                       "setor":  "SUPRIMENTOS",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "CONFERENTE",
                       "setor":  "LOGÍSTICA",
                       "pops":  9,
                       "colab":  0
                   },
                   {
                       "cargo":  "COORDENADOR INDUSTRIAL",
                       "setor":  "PRODUÇÃO",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "COORDENADORA DE MARKETING",
                       "setor":  "MARKETING",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "COORDENADORA DE MD",
                       "setor":  "MARKETING",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "COORDENADORA DE MKT DIGITAL",
                       "setor":  "MARKETING",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "ELETRICISTA",
                       "setor":  "MANUTENÇÃO",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "ELETRICISTA DE MANUTENÇÃO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  4,
                       "colab":  0
                   },
                   {
                       "cargo":  "ESTAGIÁRIA ADM",
                       "setor":  "PRODUÇÃO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "ESTAGIARIA DE ASSUNTOS REGULATÓRIOS",
                       "setor":  "RG",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "ESTAGIÁRIO",
                       "setor":  "QUALIDADE",
                       "pops":  95,
                       "colab":  0
                   },
                   {
                       "cargo":  "ESTAGIÁRIO DE P\u0026D",
                       "setor":  "P\u0026D",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE DE DP",
                       "setor":  "P\u0026D",
                       "pops":  18,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE DE LOGISTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE DE QUALIDADE",
                       "setor":  "QUALIDADE",
                       "pops":  20,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE DE RH",
                       "setor":  "RH",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE DE SUPRIMENTOS",
                       "setor":  "SUPRIMENTOS",
                       "pops":  12,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE FINANCEIRO",
                       "setor":  "FINANCEIRO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE INDUSTRIAL",
                       "setor":  "PRODUÇÃO",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "GERENTE REGIONAL DE VENDAS",
                       "setor":  "VENDAS",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "INSPETOR DE QUALIDADE",
                       "setor":  "QUALIDADE",
                       "pops":  14,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDE DE MANIPULAÇÃO",
                       "setor":  "MANIPULAÇÃO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DA MANUTENÇÃO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DE ALMOXARIFADO",
                       "setor":  "ALMOXARIFADO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DE ALMOXARIFADO/ LOGÍSITCA",
                       "setor":  "ALMOXARIFADO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DE LIMPEZA",
                       "setor":  "QUALIDADE",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DE LOGÍSTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DE MANIPULAÇÃO",
                       "setor":  "MANIPULAÇÃO",
                       "pops":  22,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DE MANUTENÇÃO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  12,
                       "colab":  0
                   },
                   {
                       "cargo":  "LÍDER DE PRODUÇÃO",
                       "setor":  "PRODUÇÃO",
                       "pops":  23,
                       "colab":  0
                   },
                   {
                       "cargo":  "MANIPULADOR",
                       "setor":  "MANIPULAÇÃO",
                       "pops":  19,
                       "colab":  0
                   },
                   {
                       "cargo":  "MECÂNICO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  14,
                       "colab":  0
                   },
                   {
                       "cargo":  "MECANICO DE MANUTENCAO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "MECÂNICO DE MANUTENÇÃO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "MECÂNICO PREPARADOR DE MÁQUINA",
                       "setor":  "MANUTENÇÃO",
                       "pops":  4,
                       "colab":  0
                   },
                   {
                       "cargo":  "MEIO OFICIAL DE MANUTENÇÃO ELETRICA",
                       "setor":  "MANUTENÇÃO",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "OFICIAL DE MANUTENCAO PREDIAL",
                       "setor":  "MANUTENÇÃO",
                       "pops":  5,
                       "colab":  0
                   },
                   {
                       "cargo":  "OFICIAL DE MANUTENÇÃO PREDIAL",
                       "setor":  "MANUTENÇÃO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "OPERADOR",
                       "setor":  "PRODUÇÃO",
                       "pops":  16,
                       "colab":  0
                   },
                   {
                       "cargo":  "OPERADOR AJUSTADOR I",
                       "setor":  "PRODUÇÃO",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "OPERADOR DE EMPILAHDEIRA",
                       "setor":  "LOGÍSTICA",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "OPERADOR DE EMPILHADEIRA",
                       "setor":  "ALMOXARIFADO",
                       "pops":  16,
                       "colab":  0
                   },
                   {
                       "cargo":  "OPERADOR DE UTILIDADES",
                       "setor":  "MANUTENÇÃO",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "PESADOR",
                       "setor":  "PESAGEM",
                       "pops":  11,
                       "colab":  0
                   },
                   {
                       "cargo":  "PESADOR I",
                       "setor":  "PESAGEM",
                       "pops":  11,
                       "colab":  0
                   },
                   {
                       "cargo":  "PESADOR II",
                       "setor":  "PESAGEM",
                       "pops":  12,
                       "colab":  0
                   },
                   {
                       "cargo":  "PESQUISADOR",
                       "setor":  "P\u0026D",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "PESQUISADOR JÚNIOR",
                       "setor":  "P\u0026D",
                       "pops":  31,
                       "colab":  0
                   },
                   {
                       "cargo":  "PESQUISADOR PLENO",
                       "setor":  "P\u0026D",
                       "pops":  34,
                       "colab":  0
                   },
                   {
                       "cargo":  "PREPARADOR DE MÁQUINA",
                       "setor":  "MANUTENÇÃO",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "PREPARADOR DE MÁQUINAS",
                       "setor":  "MANUTENÇÃO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "RECEPCIONISTA",
                       "setor":  "RECEPÇÃO",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "SECRETÁRIA",
                       "setor":  "DIRETORIA",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUEPERVISORA DE RH",
                       "setor":  "RH",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISOR ADM DE VENDAS",
                       "setor":  "VENDAS",
                       "pops":  6,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISOR CONTÁBIL",
                       "setor":  "FINANCEIRO",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISOR DE LOGÍSTICA",
                       "setor":  "LOGÍSTICA",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISOR DE MANUTENÇÃO",
                       "setor":  "MANUTENÇÃO",
                       "pops":  20,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISOR DE VENDAS",
                       "setor":  "VENDAS",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISOR FISCAL",
                       "setor":  "FISCAL",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISOR INDUSTRIAL",
                       "setor":  "INDUSTRIAL",
                       "pops":  24,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA CONTABIL E CUSTOS",
                       "setor":  "FISCAL",
                       "pops":  8,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA D VENDAS",
                       "setor":  "VENDAS",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA DE PCP",
                       "setor":  "PCP",
                       "pops":  3,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA DE RH",
                       "setor":  "RH",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA DE TESOURARIA E PLANEJAMENTO",
                       "setor":  "FISCAL",
                       "pops":  7,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA DE TRADE MARKETING",
                       "setor":  "TRADE",
                       "pops":  2,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA DE VENDAS",
                       "setor":  "VENDAS",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "SUPERVISORA RH",
                       "setor":  "RH",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "TI",
                       "setor":  "TODOS",
                       "pops":  1,
                       "colab":  0
                   },
                   {
                       "cargo":  "TODAS AS ÁREAS",
                       "setor":  "TODOS",
                       "pops":  4,
                       "colab":  0
                   }
               ],
    "setores":  [
                    {
                        "nome":  "ALMOXARIFADO",
                        "pops":  23,
                        "colab":  0,
                        "cor":  "#a1213d"
                    },
                    {
                        "nome":  "DE",
                        "pops":  20,
                        "colab":  0,
                        "cor":  "#12544d"
                    },
                    {
                        "nome":  "DIRETORIA",
                        "pops":  2,
                        "colab":  0,
                        "cor":  "#db6645"
                    },
                    {
                        "nome":  "ENVASE",
                        "pops":  1,
                        "colab":  0,
                        "cor":  "#262e45"
                    },
                    {
                        "nome":  "FINANCEIRO",
                        "pops":  10,
                        "colab":  0,
                        "cor":  "#0f766e"
                    },
                    {
                        "nome":  "FISCAL",
                        "pops":  8,
                        "colab":  0,
                        "cor":  "#7c3aed"
                    },
                    {
                        "nome":  "INDUSTRIAL",
                        "pops":  14,
                        "colab":  0,
                        "cor":  "#1d4ed8"
                    },
                    {
                        "nome":  "LIMPEZA",
                        "pops":  3,
                        "colab":  0,
                        "cor":  "#b45309"
                    },
                    {
                        "nome":  "LOGÍSTICA",
                        "pops":  15,
                        "colab":  0,
                        "cor":  "#be123c"
                    },
                    {
                        "nome":  "MANIPULAÇÃO",
                        "pops":  23,
                        "colab":  0,
                        "cor":  "#166534"
                    },
                    {
                        "nome":  "MANUTENÇÃO",
                        "pops":  43,
                        "colab":  0,
                        "cor":  "#a1213d"
                    },
                    {
                        "nome":  "MARKETING",
                        "pops":  14,
                        "colab":  0,
                        "cor":  "#12544d"
                    },
                    {
                        "nome":  "P\u0026D",
                        "pops":  42,
                        "colab":  0,
                        "cor":  "#db6645"
                    },
                    {
                        "nome":  "PCP",
                        "pops":  13,
                        "colab":  0,
                        "cor":  "#262e45"
                    },
                    {
                        "nome":  "PESAGEM",
                        "pops":  23,
                        "colab":  0,
                        "cor":  "#0f766e"
                    },
                    {
                        "nome":  "PRODUÇÃO",
                        "pops":  34,
                        "colab":  0,
                        "cor":  "#7c3aed"
                    },
                    {
                        "nome":  "Qualidade",
                        "pops":  101,
                        "colab":  0,
                        "cor":  "#1d4ed8"
                    },
                    {
                        "nome":  "RECEPÇÃO",
                        "pops":  1,
                        "colab":  0,
                        "cor":  "#b45309"
                    },
                    {
                        "nome":  "REGULATÓRIOS",
                        "pops":  2,
                        "colab":  0,
                        "cor":  "#be123c"
                    },
                    {
                        "nome":  "RG",
                        "pops":  7,
                        "colab":  0,
                        "cor":  "#166534"
                    },
                    {
                        "nome":  "RH",
                        "pops":  13,
                        "colab":  0,
                        "cor":  "#a1213d"
                    },
                    {
                        "nome":  "SAC",
                        "pops":  9,
                        "colab":  0,
                        "cor":  "#12544d"
                    },
                    {
                        "nome":  "SUPRIMENTOS",
                        "pops":  17,
                        "colab":  0,
                        "cor":  "#db6645"
                    },
                    {
                        "nome":  "TI",
                        "pops":  7,
                        "colab":  0,
                        "cor":  "#262e45"
                    },
                    {
                        "nome":  "TODOS",
                        "pops":  5,
                        "colab":  0,
                        "cor":  "#0f766e"
                    },
                    {
                        "nome":  "TRADE",
                        "pops":  3,
                        "colab":  0,
                        "cor":  "#7c3aed"
                    },
                    {
                        "nome":  "TRANFERÊNCIA",
                        "pops":  1,
                        "colab":  0,
                        "cor":  "#1d4ed8"
                    },
                    {
                        "nome":  "TRANSFERÊNCIA",
                        "pops":  4,
                        "colab":  0,
                        "cor":  "#b45309"
                    },
                    {
                        "nome":  "VENDAS",
                        "pops":  9,
                        "colab":  0,
                        "cor":  "#be123c"
                    }
                ],
                "alertas": [
                    {
                        "id": 1,
                        "type": "danger",
                        "title": "CRÍTICO: POP-042 — Controle de pH em Linha",
                        "description": "Venceu em 06/05/2026 (5 dias atrás) · 6 colaboradores do setor Qualidade precisam de novo treinamento · Solicitar revisão imediatamente.",
                        "read": false
                    },
                    {
                        "id": 2,
                        "type": "danger",
                        "title": "CRÍTICO: POP-031 — Limpeza e Higienização de Reatores",
                        "description": "Venceu em 29/04/2026 (12 dias atrás) · Produção · Roberto Melo e outros 3 colaboradores com treinamento desatualizado.",
                        "read": false
                    },
                    {
                        "id": 3,
                        "type": "warn",
                        "title": "ATENÇÃO: POP-018 — Recepção e Conferência de Insumos",
                        "description": "Vence em 19/05/2026 (8 dias) · Almoxarifado · Iniciar processo de revisão e agendamento de re-treinamento.",
                        "read": false
                    },
                    {
                        "id": 4,
                        "type": "warn",
                        "title": "ATENÇÃO: João Pedro — Conformidade 56%",
                        "description": "4 treinamentos pendentes · Qualidade · Prazo máximo: 15/05/2026 · Responsável: Supervisor de Qualidade.",
                        "read": false
                    },
                    {
                        "id": 5,
                        "type": "warn",
                        "title": "ATENÇÃO: Roberto Melo — Conformidade 50%",
                        "description": "4 treinamentos pendentes · Produção · Inclui POP vencido · Requer ação imediata.",
                        "read": false
                    },
                    {
                        "id": 6,
                        "type": "info",
                        "title": "INFO: POP-047 — Rastreabilidade de Lotes",
                        "description": "Em revisão documental desde 01/05/2026 · P&D · Versão 03 em elaboração · Previsão de conclusão: 20/05/2026.",
                        "read": false
                    }
                ]
}

