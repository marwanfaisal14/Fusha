# Power BI dashboard guide

## Model

Connect to SQL Server database `SettlementAnalytics` and select `dbo.vw_ReconciliationKPI`. For transaction-level drill-through, also load `dbo.SettlementTransaction`; relate the view by date, bank, and channel only if you create matching dimensions. A simple first version can use the view alone.

## Suggested one-page layout

1. KPI cards: Transaction Count, Gross Amount, Match Rate, Exception Amount, Average Delay.
2. Line chart: monthly transaction count and exception amount.
3. Stacked column: exception count by bank, legend = status.
4. Matrix: bank × channel with transaction count, exception count, exception amount, average delay.
5. Slicers: settlement date, bank, channel, status.

Use AED currency formatting and conditional formatting for exception amount and delay. Label the dataset as synthetic in the report footer.

## Data refresh

For a local demo, use Import mode and refresh after re-running the Python scripts and re-importing data. For scheduled refresh, configure an on-premises data gateway and credentials in Power BI Service; that is outside this sample repository.

