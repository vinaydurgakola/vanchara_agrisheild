import urllib.request, json

samples = [
    {"flow_id":"FL-VID-8091","duration":120000,"packet_count":7200,"avg_packet_size":1420.5,"packet_size_std":185.2,"bytes_sent":350000,"bytes_received":18500000,"upload_download_ratio":0.0189,"packets_per_second":60.0,"avg_inter_packet_time":16.6,"inter_packet_time_std":4.8,"protocol":"TCP"},
    {"flow_id":"FL-VOI-3312","duration":60000,"packet_count":3000,"avg_packet_size":160.0,"packet_size_std":18.5,"bytes_sent":480000,"bytes_received":480000,"upload_download_ratio":1.0,"packets_per_second":50.0,"avg_inter_packet_time":20.0,"inter_packet_time_std":2.1,"protocol":"UDP"},
    {"flow_id":"FL-WEB-5521","duration":30000,"packet_count":450,"avg_packet_size":620.0,"packet_size_std":480.0,"bytes_sent":85000,"bytes_received":450000,"upload_download_ratio":0.189,"packets_per_second":15.0,"avg_inter_packet_time":120.0,"inter_packet_time_std":210.0,"protocol":"TCP"},
    {"flow_id":"FL-FTP-9941","duration":45000,"packet_count":22500,"avg_packet_size":1460.0,"packet_size_std":65.0,"bytes_sent":650000,"bytes_received":45000000,"upload_download_ratio":0.0144,"packets_per_second":500.0,"avg_inter_packet_time":2.0,"inter_packet_time_std":1.2,"protocol":"TCP"},
    {"flow_id":"FL-GAM-7123","duration":180000,"packet_count":14400,"avg_packet_size":110.0,"packet_size_std":25.0,"bytes_sent":1200000,"bytes_received":1600000,"upload_download_ratio":0.75,"packets_per_second":80.0,"avg_inter_packet_time":12.5,"inter_packet_time_std":3.2,"protocol":"UDP"},
    {"flow_id":"FL-UNC-1049","duration":25000,"packet_count":800,"avg_packet_size":420.0,"packet_size_std":180.0,"bytes_sent":250000,"bytes_received":350000,"upload_download_ratio":0.7143,"packets_per_second":32.0,"avg_inter_packet_time":31.25,"inter_packet_time_std":25.0,"protocol":"TCP"},
]

users = ["titans_analyst_2026", "shreedhar@team.local", "tirumala@team.local", "vinay@team.local", "ramana@team.local", "guest@cipherscope.local"]

for i, s in enumerate(samples):
    data = json.dumps(s).encode()
    req = urllib.request.Request(
        "http://127.0.0.1:8000/predict",
        data=data,
        headers={"Content-Type": "application/json", "X-User-Email": users[i % len(users)]}
    )
    r = urllib.request.urlopen(req, timeout=5)
    res = json.loads(r.read())
    fid = s["flow_id"]
    cls = res["predicted_class"]
    conf = res["confidence_percentage"]
    dbid = res["db_id"]
    print("Saved:", fid, "->", cls, str(conf)+"%", "DB#"+str(dbid))

print("All sample data seeded successfully!")
