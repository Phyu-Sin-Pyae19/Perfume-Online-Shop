import axios from "axios";
import type { PerfumeDetails } from "../model/PerfumeDetails";

const PERFUME_BACKEND_URL = 'http://localhost:8080/api/perfumes';

export const getPerfumes = () =>
    axios.get<PerfumeDetails[]>(`${PERFUME_BACKEND_URL}/perfume-list`);

export const getPerfumeDetailsWithBrand = (brandName: string) =>
    axios.get<PerfumeDetails[]>(`${PERFUME_BACKEND_URL}/with/${brandName}`);


export const getPerfumeDetailsByBrandId = (brandId: number) =>
    axios.get<PerfumeDetails[]>(`${PERFUME_BACKEND_URL}/by-brand/${brandId}`);