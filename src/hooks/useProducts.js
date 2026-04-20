import axios from "axios";
import { useEffect, useState } from "react";

const useProducts = () => {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

	useEffect(() => {
		const controller = new AbortController();

		const fetchProducts = async () => {
			try {
				setLoading(true);
				setError(null);

				const { data } = await axios.get(`${API_URL}/products`, {
					signal: controller.signal,
				});

				setProducts(data);
			} catch (err) {
				if (err.name !== "CanceledError") {
					setError(err.message || "Ürünler yüklenirken bir hata oluştu.");
				}
			} finally {
				setLoading(false);
			}
		};

		fetchProducts();

		return () => controller.abort();
	}, [API_URL]);

	return { products, loading, error };
};

export default useProducts;
