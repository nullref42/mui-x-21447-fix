import * as React from 'react';
import {
  DataGridPremium,
  GridColDef,
  GridRowsProp,
  useGridApiRef,
} from '@mui/x-data-grid-premium';
import { LicenseInfo } from '@mui/x-license';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

LicenseInfo.setLicenseKey('YOUR_LICENSE_KEY');

// ── Master columns (6) ──────────────────────────────────────────────
const masterColumns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'company', headerName: 'Company', width: 180 },
  { field: 'contact', headerName: 'Contact', width: 150 },
  { field: 'country', headerName: 'Country', width: 120 },
  { field: 'revenue', headerName: 'Revenue', width: 120, type: 'number' },
  { field: 'status', headerName: 'Status', width: 110 },
];

const masterRows: GridRowsProp = [
  { id: 1, company: 'Acme Corp', contact: 'Alice', country: 'US', revenue: 500000, status: 'Active' },
  { id: 2, company: 'Globex Inc', contact: 'Bob', country: 'UK', revenue: 320000, status: 'Active' },
  { id: 3, company: 'Initech', contact: 'Carol', country: 'DE', revenue: 150000, status: 'Inactive' },
];

// ── Level-2 columns (12 — wider than master) ────────────────────────
const l2Columns: GridColDef[] = [
  { field: 'id', headerName: 'Order ID', width: 100 },
  { field: 'product', headerName: 'Product', width: 160 },
  { field: 'category', headerName: 'Category', width: 130 },
  { field: 'quantity', headerName: 'Qty', width: 80, type: 'number' },
  { field: 'price', headerName: 'Price', width: 100, type: 'number' },
  { field: 'total', headerName: 'Total', width: 110, type: 'number' },
  { field: 'date', headerName: 'Date', width: 120 },
  { field: 'warehouse', headerName: 'Warehouse', width: 130 },
  { field: 'region', headerName: 'Region', width: 110 },
  { field: 'salesperson', headerName: 'Salesperson', width: 130 },
  { field: 'discount', headerName: 'Discount', width: 100 },
  { field: 'notes', headerName: 'Notes', width: 200 },
];

const makeL2Rows = (parentId: number): GridRowsProp =>
  [1, 2, 3].map((i) => ({
    id: parentId * 100 + i,
    product: `Widget ${String.fromCharCode(64 + i)}`,
    category: 'Parts',
    quantity: i * 10,
    price: 25 + i,
    total: (25 + i) * i * 10,
    date: '2025-01-15',
    warehouse: 'WH-East',
    region: 'Northeast',
    salesperson: 'Dave',
    discount: '5%',
    notes: 'Expedited shipping requested',
  }));

// ── Level-3 columns (15 — even wider) ───────────────────────────────
const l3Columns: GridColDef[] = [
  { field: 'id', headerName: 'Line #', width: 80 },
  { field: 'sku', headerName: 'SKU', width: 120 },
  { field: 'description', headerName: 'Description', width: 200 },
  { field: 'material', headerName: 'Material', width: 120 },
  { field: 'color', headerName: 'Color', width: 100 },
  { field: 'weight', headerName: 'Weight (kg)', width: 110 },
  { field: 'dims', headerName: 'Dimensions', width: 130 },
  { field: 'origin', headerName: 'Origin', width: 110 },
  { field: 'batch', headerName: 'Batch', width: 100 },
  { field: 'qc', headerName: 'QC Status', width: 110 },
  { field: 'inspector', headerName: 'Inspector', width: 120 },
  { field: 'inspDate', headerName: 'Insp. Date', width: 120 },
  { field: 'shelf', headerName: 'Shelf Loc', width: 110 },
  { field: 'hazmat', headerName: 'Hazmat', width: 90 },
  { field: 'comments', headerName: 'Comments', width: 220 },
];

const makeL3Rows = (parentId: number): GridRowsProp =>
  [1, 2].map((i) => ({
    id: parentId * 100 + i,
    sku: `SKU-${parentId}-${i}`,
    description: 'High-grade component',
    material: 'Aluminium',
    color: 'Silver',
    weight: 1.2 * i,
    dims: '10×5×3 cm',
    origin: 'Japan',
    batch: `B-${parentId}`,
    qc: 'Passed',
    inspector: 'Eve',
    inspDate: '2025-01-14',
    shelf: 'A3-R7',
    hazmat: 'No',
    comments: 'Within tolerance',
  }));

// ── Helpers ──────────────────────────────────────────────────────────
/** Sum of all column widths (+ a small buffer for borders / padding). */
const totalColWidth = (cols: GridColDef[]) =>
  cols.reduce((s, c) => s + (c.width as number ?? 100), 0) + 50;

/**
 * Shared sx that strips scrollbars from a nested DataGrid and lets its
 * content overflow into the parent's scroll container.
 */
const nestedGridSx = (minW: number) =>
  ({
    border: 'none',
    minWidth: minW,
    // Kill the nested grid's own scrollbars
    '& .MuiDataGrid-virtualScroller': {
      overflow: 'hidden !important',
    },
    '& .MuiDataGrid-scrollbar': {
      display: 'none !important',
    },
    // Let detail panels overflow so the parent scroll container picks them up
    '& .MuiDataGrid-detailPanel': {
      overflow: 'visible !important',
    },
    '& .MuiDataGrid-detailPanelContent': {
      overflow: 'visible !important',
    },
  }) as const;

// ── Level-3 grid (innermost) ─────────────────────────────────────────
function Level3Detail({ parentId }: { parentId: number }) {
  const rows = React.useMemo(() => makeL3Rows(parentId), [parentId]);
  const minW = totalColWidth(l3Columns);

  return (
    <Box sx={{ pl: 4, py: 1, minWidth: minW }}>
      <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
        Line Items (Level 3)
      </Typography>
      <DataGridPremium
        rows={rows}
        columns={l3Columns}
        autoHeight
        hideFooter
        disableColumnMenu
        sx={nestedGridSx(minW)}
      />
    </Box>
  );
}

// ── Level-2 grid ─────────────────────────────────────────────────────
function Level2Detail({ parentId }: { parentId: number }) {
  const rows = React.useMemo(() => makeL2Rows(parentId), [parentId]);
  const minW = totalColWidth(l2Columns);

  const getDetailPanelContent = React.useCallback(
    (params: any) => <Level3Detail parentId={params.row.id} />,
    [],
  );

  return (
    <Box sx={{ pl: 4, py: 1, minWidth: minW }}>
      <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
        Orders (Level 2)
      </Typography>
      <DataGridPremium
        rows={rows}
        columns={l2Columns}
        autoHeight
        hideFooter
        disableColumnMenu
        getDetailPanelContent={getDetailPanelContent}
        getDetailPanelHeight={() => 'auto'}
        sx={nestedGridSx(minW)}
      />
    </Box>
  );
}

// ── Master grid (top-level — the ONLY one with scrollbars) ───────────
export default function App() {
  const getDetailPanelContent = React.useCallback(
    (params: any) => <Level2Detail parentId={params.row.id} />,
    [],
  );

  return (
    <Box sx={{ height: 600, width: '100%', p: 2 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Master-Detail DataGrid — Single Scrollbar Fix (#21447)
      </Typography>
      <DataGridPremium
        rows={masterRows}
        columns={masterColumns}
        getDetailPanelContent={getDetailPanelContent}
        getDetailPanelHeight={() => 'auto'}
        sx={{
          height: 500,
          // Let the detail panel content overflow so it widens the scroll area
          '& .MuiDataGrid-detailPanel': {
            overflow: 'visible !important',
          },
          '& .MuiDataGrid-detailPanelContent': {
            overflow: 'visible !important',
          },
        }}
      />
    </Box>
  );
}
