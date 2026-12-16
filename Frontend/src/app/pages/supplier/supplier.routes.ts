import { Routes } from "@angular/router";
import { AuthGuard } from "../../guards/auth.guard";
import { SupplierDocuments } from "./components/supplier-documents/supplier-documents";

export const routes: Routes = [

  {
    path: 'supplierlist',
    loadComponent: () =>
      import('./components/supplier-list/supplier-list').then((c) => c.SupplierList),
  },
  {
    path: 'managedocuments/:id',
    component: SupplierDocuments
  },

  {
    path: '',
    canActivate: [AuthGuard],
    loadComponent: () => import('./supplier').then(c => c.Supplier)
  },
  
  {
    path: ':id',
    loadComponent: () => import('./supplier').then(c => c.Supplier)
  },
    {
    path: 'renewal/:id',
    loadComponent: () => import('./supplier').then(c => c.Supplier)
  },
];