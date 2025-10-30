"use client";

import { useState, useEffect } from "react";
import { db, storage } from "@/lib/firebase"; // We'll set this up below
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function AdminDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch existing products
  useEffect(() => {
    const fetchProducts = async () => {
      const snapshot = await getDocs(collection(db, "products"));
      setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    fetchProducts();
  }, []);

  // ✅ Add product to Firestore
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !imageFile) return alert("Fill all fields!");
    setLoading(true);

    try {
      // Upload image to storage
      const imageRef = ref(storage, `products/${imageFile.name}-${Date.now()}`);
      await uploadBytes(imageRef, imageFile);
      const imageUrl = await getDownloadURL(imageRef);

      // Add to Firestore
      await addDoc(collection(db, "products"), {
        name,
        description,
        price: parseFloat(price),
        image: imageUrl,
        createdAt: serverTimestamp(),
      });

      alert("✅ Product added!");
      setName("");
      setDescription("");
      setPrice("");
      setImageFile(null);

      // Refresh list
      const snapshot = await getDocs(collection(db, "products"));
      setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    } catch (err) {
      console.error(err);
      alert("❌ Error adding product");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete product
  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, "products", id));
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">🛠️ Admin Dashboard</h2>

      <form
        onSubmit={handleAddProduct}
        className="border rounded-4 p-4 shadow-sm bg-white mb-5"
      >
        <h5 className="mb-3">Add New Product</h5>

        <div className="row g-3">
          <div className="col-md-4">
            <input
              type="text"
              placeholder="Product Name"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <input
              type="number"
              placeholder="Price"
              className="form-control"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <input
              type="file"
              className="form-control"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </div>
          <div className="col-12">
            <textarea
              placeholder="Description"
              className="form-control"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary mt-3 px-4"
          type="submit"
          disabled={loading}
        >
          {loading ? "Uploading..." : "Add Product"}
        </button>
      </form>

      <h4 className="mb-3">🧾 All Products</h4>
      <div className="row g-4">
        {products.map((p) => (
          <div className="col-md-4" key={p.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={p.image}
                className="card-img-top"
                alt={p.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="fw-semibold">{p.name}</h5>
                <p className="text-muted small">{p.description}</p>
                <p className="fw-bold">₹{p.price}</p>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
