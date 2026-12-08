CREATE DATABASE SettlementAnalytics;
GO
USE SettlementAnalytics;
GO

CREATE TABLE dbo.SettlementTransaction (
    transaction_id varchar(20) NOT NULL PRIMARY KEY,
    transaction_ts datetime2 NOT NULL,
    settlement_date date NOT NULL,
    bank varchar(80) NOT NULL,
    channel varchar(30) NOT NULL,
    currency char(3) NOT NULL,
    transaction_amount decimal(12,2) NOT NULL,
    partner_amount decimal(12,2) NULL,
    status varchar(40) NOT NULL,
    settlement_delay_days tinyint NOT NULL,
    CONSTRAINT CK_SettlementTransaction_Status CHECK (status IN
      ('Matched','Amount mismatch','Missing partner record','Late settlement'))
);
GO
CREATE INDEX IX_SettlementTransaction_DateBank ON dbo.SettlementTransaction(settlement_date,bank) INCLUDE(channel,status,transaction_amount,partner_amount,settlement_delay_days);
GO
CREATE VIEW dbo.vw_ReconciliationKPI AS
SELECT settlement_date, bank, channel, status,
       COUNT_BIG(*) AS transaction_count,
       SUM(transaction_amount) AS gross_amount_aed,
       SUM(CASE WHEN status <> 'Matched' THEN 1 ELSE 0 END) AS exception_count,
       SUM(CASE WHEN status <> 'Matched' THEN transaction_amount ELSE 0 END) AS exception_amount_aed,
       AVG(CAST(settlement_delay_days AS decimal(10,2))) AS avg_delay_days
FROM dbo.SettlementTransaction
GROUP BY settlement_date, bank, channel, status;
GO
-- After creating the table, import data/settlement_transactions.csv with SQL Server Import Flat File.
-- Empty partner_amount values should be imported as NULL.

