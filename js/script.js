// Dados dos Produtos com Múltiplas Imagens e Cores
const produtosData = {
    fitness: [
        {
            id: 'legging-dourada',
            nome: 'Legging Dourada Impacto',
            preco: '0,00',
            tamanhos: ['PP', 'P', 'M', 'G', 'GG'],
            cores: {
                'Dourado': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Legging+Dourada+Frente',
                        'https://via.placeholder.com/600x700?text=Legging+Dourada+Lado',
                        'https://via.placeholder.com/600x700?text=Legging+Dourada+Costas'
                    ]
                },
                'Preto': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Legging+Preto+Frente',
                        'https://via.placeholder.com/600x700?text=Legging+Preto+Lado',
                        'https://via.placeholder.com/600x700?text=Legging+Preto+Costas'
                    ]
                },
                'Rosa': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Legging+Rosa+Frente',
                        'https://via.placeholder.com/600x700?text=Legging+Rosa+Lado',
                        'https://via.placeholder.com/600x700?text=Legging+Rosa+Costas'
                    ]
                }
            }
        },
        {
            id: 'top-fitness',
            nome: 'Top Fitness Premium',
            preco: '0,00',
            tamanhos: ['PP', 'P', 'M', 'G', 'GG'],
            cores: {
                'Rosa': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Top+Rosa+Frente',
                        'https://via.placeholder.com/600x700?text=Top+Rosa+Lado',
                        'https://via.placeholder.com/600x700?text=Top+Rosa+Costas'
                    ]
                },
                'Branco': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Top+Branco+Frente',
                        'https://via.placeholder.com/600x700?text=Top+Branco+Lado',
                        'https://via.placeholder.com/600x700?text=Top+Branco+Costas'
                    ]
                }
            }
        }
    ],
    sapatos: [
        {
            id: 'tenis-esportivo',
            nome: 'Tênis Esportivo Elegante',
            preco: '0,00',
            tamanhos: ['34', '35', '36', '37', '38', '39', '40', '41', '42', '43'],
            cores: {
                'Dourado': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Tenis+Dourado+Frente',
                        'https://via.placeholder.com/600x700?text=Tenis+Dourado+Lado',
                        'https://via.placeholder.com/600x700?text=Tenis+Dourado+Costas'
                    ]
                },
                'Rosa': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Tenis+Rosa+Frente',
                        'https://via.placeholder.com/600x700?text=Tenis+Rosa+Lado',
                        'https://via.placeholder.com/600x700?text=Tenis+Rosa+Costas'
                    ]
                }
            }
        },
        {
            id: 'tenis-premium',
            nome: 'Tênis Premium Gold',
            preco: '0,00',
            tamanhos: ['34', '35', '36', '37', '38', '39', '40', '41', '42', '43'],
            cores: {
                'Dourado': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Tenis+Premium+Frente',
                        'https://via.placeholder.com/600x700?text=Tenis+Premium+Lado',
                        'https://via.placeholder.com/600x700?text=Tenis+Premium+Costas'
                    ]
                }
            }
        },
        {
            id: 'tenis-impacto',
            nome: 'Tênis Impacto Sport',
            preco: '0,00',
            tamanhos: ['34', '35', '36', '37', '38', '39', '40', '41', '42', '43'],
            cores: {
                'Rosa': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Tenis+Impacto+Frente',
                        'https://via.placeholder.com/600x700?text=Tenis+Impacto+Lado',
                        'https://via.placeholder.com/600x700?text=Tenis+Impacto+Costas'
                    ]
                }
            }
        }
    ],
    perfumes: [
        {
            id: 'perfume-dourado',
            nome: 'Perfume Impacto Dourado',
            preco: '0,00',
            tamanhos: ['Único'],
            cores: {
                'Dourado': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Perfume+Dourado+Frente',
                        'https://via.placeholder.com/600x700?text=Perfume+Dourado+Lado'
                    ]
                }
            }
        },
        {
            id: 'essencia-premium',
            nome: 'Essência Premium Fit',
            preco: '0,00',
            tamanhos: ['Único'],
            cores: {
                'Rosa': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Essencia+Rosa+Frente',
                        'https://via.placeholder.com/600x700?text=Essencia+Rosa+Lado'
                    ]
                }
            }
        },
        {
            id: 'fragrancia-elegante',
            nome: 'Fragrância Elegante Impacto',
            preco: '0,00',
            tamanhos: ['Único'],
            cores: {
                'Dourado': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Fragrancia+Dourado+Frente',
                        'https://via.placeholder.com/600x700?text=Fragrancia+Dourado+Lado'
                    ]
                },
                'Rosa': {
                    imagens: [
                        'https://via.placeholder.com/600x700?text=Fragrancia+Rosa+Frente',
                        'https://via.placeholder.com/600x700?text=Fragrancia+Rosa+Lado'
                    ]
                }
            }
        }
    ]
};

// Estado Global de cada Card
const cardStates = {};

// Inicializar cards de produto
function inicializarCard(cardId, categoria, produtoIndex) {
    cardStates[cardId] = {
        categoria: categoria,
        produtoIndex: produtoIndex,
        imagemAtual: 0,
        corSelecionada: null,
        tamanhoSelecionado: null,
        quantidade: 1
    };

    const produto = produtosData[categoria][produtoIndex];
    
    // Se não foi selecionada nenhuma cor, selecionar a primeira
    if (!cardStates[cardId].corSelecionada) {
        cardStates[cardId].corSelecionada = Object.keys(produto.cores)[0];
    }

    // Atualizar imagem inicial
    atualizarImagemCard(cardId);
    
    // Adicionar listeners aos botões de cor
    const botoesCorCard = document.querySelectorAll(`#${cardId} .botao-cor`);
    botoesCorCard.forEach(botao => {
        botao.addEventListener('click', function() {
            trocarCor(cardId, this.dataset.cor);
        });
    });

    // Adicionar listeners ao seletor de tamanho
    const seletorTamanho = document.querySelector(`#${cardId} .seletor-tamanho`);
    if (seletorTamanho) {
        seletorTamanho.addEventListener('change', function() {
            cardStates[cardId].tamanhoSelecionado = this.value;
        });
    }

    // Adicionar listeners ao input de quantidade
    const inputQuantidade = document.querySelector(`#${cardId} .quantidade-input`);
    if (inputQuantidade) {
        inputQuantidade.addEventListener('change', function() {
            cardStates[cardId].quantidade = parseInt(this.value) || 1;
        });
    }

    // Adicionar listeners aos botões de navegação de imagem
    const btnProxima = document.querySelector(`#${cardId} .btn-proxima`);
    const btnAnterior = document.querySelector(`#${cardId} .btn-anterior`);
    
    if (btnProxima) {
        btnProxima.addEventListener('click', function() {
            proximaImagem(cardId);
        });
    }
    
    if (btnAnterior) {
        btnAnterior.addEventListener('click', function() {
            imagemAnterior(cardId);
        });
    }

    // Botão de envio para WhatsApp
    const btnComprar = document.querySelector(`#${cardId} .btn-comprar`);
    if (btnComprar) {
        btnComprar.addEventListener('click', function() {
            if (!cardStates[cardId].tamanhoSelecionado) {
                alert('Por favor, selecione um tamanho!');
                return;
            }
            enviarParaWhatsApp(cardId);
        });
    }
}

function atualizarImagemCard(cardId) {
    const estado = cardStates[cardId];
    const produto = produtosData[estado.categoria][estado.produtoIndex];
    const imagens = produto.cores[estado.corSelecionada].imagens;
    
    const imgElement = document.querySelector(`#${cardId} .imagem-principal`);
    const counterElement = document.querySelector(`#${cardId} .imagem-contador`);
    
    if (imgElement) {
        imgElement.src = imagens[estado.imagemAtual];
    }
    if (counterElement) {
        counterElement.textContent = `${estado.imagemAtual + 1}/${imagens.length}`;
    }
}

function proximaImagem(cardId) {
    const estado = cardStates[cardId];
    const produto = produtosData[estado.categoria][estado.produtoIndex];
    const totalImagens = produto.cores[estado.corSelecionada].imagens.length;
    
    estado.imagemAtual = (estado.imagemAtual + 1) % totalImagens;
    atualizarImagemCard(cardId);
}

function imagemAnterior(cardId) {
    const estado = cardStates[cardId];
    const produto = produtosData[estado.categoria][estado.produtoIndex];
    const totalImagens = produto.cores[estado.corSelecionada].imagens.length;
    
    estado.imagemAtual = (estado.imagemAtual - 1 + totalImagens) % totalImagens;
    atualizarImagemCard(cardId);
}

function trocarCor(cardId, novaCor) {
    const estado = cardStates[cardId];
    estado.corSelecionada = novaCor;
    estado.imagemAtual = 0;
    
    // Atualizar estilo dos botões de cor
    const botoesCorCard = document.querySelectorAll(`#${cardId} .botao-cor`);
    botoesCorCard.forEach(botao => {
        if (botao.dataset.cor === novaCor) {
            botao.classList.add('ativo');
        } else {
            botao.classList.remove('ativo');
        }
    });

    atualizarImagemCard(cardId);
}

function enviarParaWhatsApp(cardId) {
    const estado = cardStates[cardId];
    const produto = produtosData[estado.categoria][estado.produtoIndex];
    const imagemSelecionada = produto.cores[estado.corSelecionada].imagens[estado.imagemAtual];

    // Montar mensagem detalhada em texto simples (sem emojis)
    const mensagem = `
*PEDIDO IMPACTO FIT*

*Produto:* ${produto.nome}
*Cor:* ${estado.corSelecionada}
*Tamanho:* ${estado.tamanhoSelecionado}
*Quantidade:* ${estado.quantidade}
*Preço Unitário:* R$ ${produto.preco}
*Total:* R$ ${(parseFloat(produto.preco.replace(',', '.')) * estado.quantidade).toFixed(2)}

Gostaria de mais informações sobre este produto!
    `.trim();

    // Codificar mensagem
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Número do WhatsApp
    const telefone = "5585933005222";
    
    // Link WhatsApp
    const urlWhatsApp = `https://wa.me/${telefone}?text=${mensagemCodificada}`;

    // Abrir WhatsApp
    window.open(urlWhatsApp, '_blank');

    // Opcional: Tentar enviar a foto também (nem sempre funciona via WhatsApp Web)
    console.log('Produto selecionado:', produto.nome);
    console.log('Cor:', estado.corSelecionada);
    console.log('Imagem:', imagemSelecionada);
}

// Telefone padrão para WhatsApp direto
const telefoneCliente = "5585933005222";