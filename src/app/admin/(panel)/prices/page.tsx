import { updatePrices } from '@/features/admin/actions/config';
import { ActionForm } from '@/features/admin/components/ActionForm';
import { requireAdmin } from '@/server/auth';
import { currencies, defaultPrices, priceNames } from '@/domain/catalog';
import { getPrices } from '@/server/repositories/config';

export default async function PricesPage() {
  await requireAdmin();
  const p = await getPrices();
  return (
    <>
      <h1>Harga</h1>
      <div className="card">
        <p className="muted" style={{ marginBottom: 14 }}>
          Tiap mata uang punya harga sendiri, bukan hasil konversi kurs. Harga di pesanan yang udah masuk
          nggak ikut berubah.
        </p>
        <ActionForm action={updatePrices} button="Simpan semua harga">
          <div className="scroll" style={{ marginBottom: 18 }}>
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  {currencies.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.keys(defaultPrices).map((id) => (
                  <tr key={id}>
                    <td>{priceNames[id]}</td>
                    {currencies.map((c) => (
                      <td key={c}>
                        <input
                          className="inp"
                          name={`${id}.${c}`}
                          aria-label={`${priceNames[id]} dalam ${c}`}
                          inputMode="numeric"
                          defaultValue={p[id][c]}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ActionForm>
      </div>
    </>
  );
}
