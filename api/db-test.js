
export default async function handler(req, res) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return res.status(500).json({
      success: false,
      message: "Environment variables missing",
      urlPresent: !!url,
      keyPresent: !!key
    });
  }

  try {
    const response = await fetch(
      `${url.replace(/\/+$/, "")}/auth/v1/settings`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`
        }
      }
    );

    return res.status(response.ok ? 200 : 500).json({
      success: response.ok,
      message: response.ok
        ? "MUBA SHOP Database connected!"
        : "Supabase rejected the request",
      status: response.status
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Connection error",
      error: error.message
    });
  }
}
