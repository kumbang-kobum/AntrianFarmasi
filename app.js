// Impor Express.js
const express = membutuhkan('ekspres');

// Buat aplikasi Express
aplikasi const = express();

// Middleware untuk mengurai badan JSONapp.use(express.json());

// Atur port dan verify_token
const port = proses.env.PORT || 3000;
const verifyToken = proses.env.VERIFY_TOKEN;

// Rute untuk permintaan GETapp.get('/', (req, res) => {
  const { 'hub.mode': mode, 'hub.challenge': challenge, 'hub.verify_token': token } = req.query;

  jika (mode === 'berlangganan' && token === verifyToken) {console.log('WEBHOOK TERVERIFIKASI');res.status(200).kirim(tantangan);
  } lain {res.status(403).akhir ();
  }
});

// Rute untuk permintaan POSTapp.post('/', (permintah, res) => {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);console.log(`\n\nWebhook menerima ${timestamp}\n`);konsol.log(JSON.stringify(req.body, null, 2));res.status(200).akhir();
});

// Mulai serverapp.listen(port, () => {console.log(`\nMendengarkan pada port ${port}\n`);
});
