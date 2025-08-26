# GUIDE

## Store User Preferences Guide

This guide will walk you through the steps to store and manage user preferences for table columns in your application.

## 1. Define Unique Keys for Tables

Create a `table.ts` file under `src/utils/constants` and declare unique keys for your tables:

```typescript
export const TABLES = {
  COMPANY_WIDE: {
    MAIN_TABLE: 'TICKET_MANAGEMENT_COMPANY_WIDE_MAIN_TABLE',
  },
  TICKET_QUEUE: {
    MAIN_TABLE: 'TICKET_MANAGEMENT_TICKET_QUEUE_MAIN_TABLE',
  },
  SETTINGS: {
    SUPPORT_TEAMS: {
      MAIN_TABLE: 'TICKET_MANAGEMENT_SETTINGS_SUPPORT_TEAMS_MAIN_TABLE',
    },
  },
}
```

## 2. Add API Service for Updating Table Columns

Modify `src/services/api/global.ts`:

```typescript
updateTableColumns: build.mutation<
  IApiResponse<any>,
  {
    tableName: string;
    columns: string[];
  }
>({
  query: ({ tableName, columns }) => ({
    url: `${authUrl}themes/tables`,
    method: 'PUT',
    body: { tableName, columns },
  }),
}),
```

Then, export `useUpdateTableColumnsMutation`.

## 3. Modify Global Store

### Load Table Columns from Local Storage

Modify `src/stores/globalSlice.ts`:

```typescript
const loadTableColumnsFromStorage = (): { [key: string]: string[] } => {
  try {
    const storedColumns = localStorage.getItem('table_columns')
    if (storedColumns) {
      const parsedColumns = JSON.parse(storedColumns)
      return parsedColumns && typeof parsedColumns === 'object'
        ? parsedColumns
        : {}
    }
    return {}
  } catch (error) {
    console.error('Failed to load tableColumns from localStorage:', error)
    return {}
  }
}
```

### Update `GlobalState` Interface

```typescript
interface GlobalState {
  tableColumns: {
    [key: string]: string[]
  }
}
```

### Add to Initial State

```typescript
const initialState: GlobalState = {
  tableColumns: loadTableColumnsFromStorage(),
}
```

### Add Reducer Function

```typescript
updateTableColumns(
  state,
  action: PayloadAction<{
    tableKey: string;
    columns: string[];
  }>
) {
  const { tableKey, columns } = action.payload;
  if (tableKey && columns) {
    state.tableColumns = { ...state.tableColumns, [tableKey]: columns };
    localStorage.setItem('table_columns', JSON.stringify(state.tableColumns));
  }
},
```

### Export the Reducer

Ensure `updateTableColumns` is exported.

## 4. Create `TableColumnSelectorWithAPI` Component

Under `/src/components/common`, create `table-column-selector-with-api.tsx`:

```typescript
import {
  TableColumnSelector,
  TableColumnSelectorProps,
} from '@paxanimi-hr-os/hros/ui';
import { useUpdateTableColumnsMutation } from '@/services/api/global';
import { useAppDispatch } from '@/stores/configureStore';
import { updateTableColumns } from '@/stores/globalSlice';

const TableColumnSelectorWithAPI = (
  props: TableColumnSelectorProps & { tableKey?: string }
) => {
  const { columns, initialShowingColumns, onChange, popoverConfig, tableKey, ...rest } = props;
  const dispatch = useAppDispatch();
  const [updateTableColumnsAPI] = useUpdateTableColumnsMutation();

  const onChangeTableColumns = async (arr: string[]) => {
    if (!tableKey) return;
    dispatch(updateTableColumns({ tableKey, columns: arr }));
    await updateTableColumnsAPI({ tableName: tableKey, columns: arr });
    onChange?.(arr);
  };

  return (
    <TableColumnSelector
      columns={columns}
      initialShowingColumns={initialShowingColumns}
      onChange={onChangeTableColumns}
      popoverConfig={{ placement: 'bottomRight', ...popoverConfig }}
      {...rest}
    />
  );
};

export default TableColumnSelectorWithAPI;
```

## 5. Usage Example

### Get Visible Columns

```typescript
const { tableColumns } = useTypedSelector((state) => state.global)

const visibleColumnKeys = useMemo(() => {
  return (
    tableColumns[TABLES.COMPANY_WIDE.MAIN_TABLE] ||
    columns.map((col) => col.key)
  )
}, [JSON.stringify(tableColumns), columns])
```

### Add the Column Selector Button

```typescript
<TableColumnSelectorWithAPI
  columns={columns}
  initialShowingColumns={visibleColumnKeys}
  tableKey={TABLES.COMPANY_WIDE.MAIN_TABLE} // Key from step 1
/>
```

### Modify Table Props

```typescript
<Table
  columns={columns}
  // add this prop
  visibleColumnKeys={visibleColumnKeys}
  dataSource={formattedData}
  {...}
/>
```

## 6. Need Help?

If you have any questions, feel free to contact me on Google Chat: `lewis.nguyen@terralogic.com`.

If you have suggestions for simplifications or improvements, let me know!

Thanks! 🎉
