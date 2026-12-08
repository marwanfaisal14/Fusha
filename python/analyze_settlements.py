"""Analyze settlement exceptions in the sample CSV and export a Power BI-ready summary."""
import csv
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = ROOT / 'data' / 'settlement_transactions.csv'
summary = defaultdict(lambda: {'transactions': 0, 'gross_amount': 0.0, 'exceptions': 0, 'exception_amount': 0.0, 'delay_total': 0})
with source.open(encoding='utf-8-sig', newline='') as f:
    for row in csv.DictReader(f):
        key=(row['settlement_date'][:7],row['bank'],row['channel'],row['status'])
        item=summary[key]
        amount=float(row['transaction_amount'])
        item['transactions'] += 1
        item['gross_amount'] += amount
        item['delay_total'] += int(row['settlement_delay_days'])
        if row['status'] != 'Matched':
            item['exceptions'] += 1
            item['exception_amount'] += amount
out=ROOT/'data'/'monthly_reconciliation_summary.csv'
with out.open('w',encoding='utf-8-sig',newline='') as f:
    fields=['month','bank','channel','status','transactions','gross_amount_aed','exceptions','exception_amount_aed','avg_delay_days']
    w=csv.DictWriter(f,fieldnames=fields); w.writeheader()
    for (month,bank,channel,status),item in sorted(summary.items()):
        w.writerow({'month':month,'bank':bank,'channel':channel,'status':status,'transactions':item['transactions'],
          'gross_amount_aed':round(item['gross_amount'],2),'exceptions':item['exceptions'],
          'exception_amount_aed':round(item['exception_amount'],2),
          'avg_delay_days':round(item['delay_total']/item['transactions'],2)})
print(f'Analyzed {sum(x["transactions"] for x in summary.values())} transactions; wrote {len(summary)} summary rows to {out}')

