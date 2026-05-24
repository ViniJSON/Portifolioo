function Navbar() {
    return (
        <nav class="navbar bg-dark navbar-dark navbar-expand-sm">
        <div class="container">
            <img src="/img/Logo-fit-life-pequena.png" alt="logo"></img>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuNavbar">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="menuNavbar">
                <div class="navbar-nav me-auto">
                    <a href="#" class="nav-link active">Principal</a>
                    <div class="dropdown">
                        <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Produtos</a>
                        <ul class="dropdown-menu">
                            <li><a href="/pages/loja-suplemento.html#MaisVendidos" class="dropdown-item">Os mais vendidos</a></li>
                            <li><a href="/pages/loja-suplemento.html#WheyProtein" class="dropdown-item">Whey protein</a></li>
                            <li><a href="/pages/loja-suplemento.html#Creatina" class="dropdown-item">Creatina</a></li>
                            <li><a href="/pages/loja-suplemento.html#PreTreino" class="dropdown-item">Pré treino</a></li>
                            <li><a href="/pages/loja-suplemento.html#Roupas" class="dropdown-item">Roupas</a></li>
                            <li><a href="/pages/loja-suplemento.html#Acessorios" class="dropdown-item">Acessórios</a></li>
                            <li><a href="/pages/loja-suplemento.html#Tenis" class="dropdown-item">Tênis</a></li>
                        </ul>
                    </div>
                    <a href="/pages/listagem.html" class="nav-link">Lista</a>
                    <a href="/pages/dashboard.html" class="nav-link">Dashboard</a>
                </div>
            </div>
            <form action="" class="d-flex">
                <div class="input-group">
                    <input type="search" class="form-control" placeholder="Buscar...">
                    <button type="submit" class="btn btn-outline-primary">Buscar</button>
                </div>
            </form>
        </div>
    </nav>
    )
}