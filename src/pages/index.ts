import type { ComponentType } from 'react'
import { DevServices, DevBugs, DevPerf, DevPcs } from './dev'
import { DevopsCluster, DevopsDatadog, DevopsPipe, DevopsMeal, DevopsInfra } from './devops'
import { CareKnown, CareQueue, CareClarity, CareEscal } from './care'
import { ProductRoadmap, ProductUx, ProductThemes, ProductRelcal } from './product'
import {
  SalesPipeline, SalesImpl, SalesFootprint, SalesGeo, SalesRenewals, SalesWinloss, SalesProof,
} from './sales'

/** `${role}_${navId}` → page component. Keys mirror ROLE_META nav ids. */
export const PAGES: Record<string, ComponentType> = {
  dev_svc: DevServices,
  dev_bugs: DevBugs,
  dev_perf: DevPerf,
  dev_pcs: DevPcs,

  devops_cluster: DevopsCluster,
  devops_dd: DevopsDatadog,
  devops_pipe: DevopsPipe,
  devops_meal: DevopsMeal,
  devops_infra: DevopsInfra,

  care_known: CareKnown,
  care_queue: CareQueue,
  care_clarity: CareClarity,
  care_escal: CareEscal,

  product_roadmap: ProductRoadmap,
  product_ux: ProductUx,
  product_themes: ProductThemes,
  product_relcal: ProductRelcal,

  sales_pipeline: SalesPipeline,
  sales_impl: SalesImpl,
  sales_footprint: SalesFootprint,
  sales_geo: SalesGeo,
  sales_renewals: SalesRenewals,
  sales_winloss: SalesWinloss,
  sales_proof: SalesProof,
}
