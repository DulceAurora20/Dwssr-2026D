import { getHomeViewModel } from "./home.service";

export default function renderHome(req, res){
// Cargando el viewModel
  const ViewModel = getHomeViewModel()
  // Entregando la vista
  res.render('index', ViewModel)
}