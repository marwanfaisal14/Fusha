import csv, random
from datetime import datetime, timedelta
from pathlib import Path

random.seed(20261208)
out = Path(__file__).resolve().parents[1] / 'data' / 'settlement_transactions.csv'
out.parent.mkdir(parents=True, exist_ok=True)
channels = ['POS', 'E-commerce', 'ATM']
banks = ['Cedar Bank', 'Gulf Horizon', 'Nile Capital', 'Union Crescent']
rows = []
start = datetime(2026, 1, 1)
for i in range(1, 2401):
    dt = start + timedelta(minutes=random.randint(0, 334*24*60))
    amount = round(random.uniform(12, 2800), 2)
    channel = random.choices(channels, [0.58, 0.32, 0.10])[0]
    bank = random.choice(banks)
    status = random.choices(['Matched', 'Amount mismatch', 'Missing partner record', 'Late settlement'], [0.91,0.035,0.025,0.03])[0]
    delay = random.randint(0, 6) if status != 'Late settlement' else random.randint(2, 8)
    partner_amount = amount
    if status == 'Amount mismatch':
        partner_amount = round(amount + random.choice([-1,1]) * round(random.uniform(1,75),2),2)
    elif status == 'Missing partner record':
        partner_amount = ''
    rows.append({
        'transaction_id': f'TXN-{i:06d}', 'transaction_ts': dt.isoformat(timespec='seconds'),
        'settlement_date': (dt.date()+timedelta(days=delay)).isoformat(), 'bank': bank,
        'channel': channel, 'currency': 'AED', 'transaction_amount': f'{amount:.2f}',
        'partner_amount': partner_amount if partner_amount == '' else f'{partner_amount:.2f}',
        'status': status, 'settlement_delay_days': delay,
    })
with out.open('w', newline='', encoding='utf-8-sig') as f:
    w=csv.DictWriter(f, fieldnames=rows[0].keys()); w.writeheader(); w.writerows(rows)
print(f'Wrote {len(rows)} rows to {out}')

