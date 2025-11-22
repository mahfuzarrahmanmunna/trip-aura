// src/app/page.js
"use client";
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { Building, MapPin, Users, Activity, ChevronDown, Search, Filter, Plus, Edit, Trash2, Eye } from 'lucide-react';

export default function WarehousePage() {
    const [warehouses, setWarehouses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('all');
    const [expandedWarehouse, setExpandedWarehouse] = useState(null);
    const [expandedCity, setExpandedCity] = useState(null);
    const [showFilters, setShowFilters] = useState(false);

    // Demo data similar to PostgreSQL structure
    useEffect(() => {
        setTimeout(() => {
            setWarehouses([
                {
                    id: 1,
                    district: 'Dhaka',
                    info: {
                        region: 'Central',
                        cities: [
                            {
                                city_name: 'Mirpur',
                                service_centers: [
                                    { name: 'SC-01', status: 'active', employees: 12 },
                                    { name: 'SC-02', status: 'inactive', employees: 0 }
                                ]
                            },
                            {
                                city_name: 'Uttara',
                                service_centers: [
                                    { name: 'SC-03', status: 'active', employees: 9 }
                                ]
                            }
                        ]
                    }
                },
                {
                    id: 2,
                    district: 'Chittagong',
                    info: {
                        region: 'South',
                        cities: [
                            {
                                city_name: 'Pahartali',
                                service_centers: [
                                    { name: 'SC-07', status: 'active', employees: 15 }
                                ]
                            }
                        ]
                    }
                },
                {
                    id: 3,
                    district: 'Rajshahi',
                    info: {
                        region: 'North',
                        cities: [
                            {
                                city_name: 'Boalia',
                                service_centers: [
                                    { name: 'SC-11', status: 'active', employees: 8 },
                                    { name: 'SC-12', status: 'active', employees: 10 }
                                ]
                            },
                            {
                                city_name: 'Rajpara',
                                service_centers: [
                                    { name: 'SC-13', status: 'inactive', employees: 0 }
                                ]
                            }
                        ]
                    }
                }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    // Get unique regions for filter
    const regions = [...new Set(warehouses.map(w => w.info.region))];

    // Filter warehouses based on search and region
    const filteredWarehouses = warehouses.filter(warehouse => {
        const matchesSearch = warehouse.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
            warehouse.info.cities.some(city =>
                city.city_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                city.service_centers.some(sc =>
                    sc.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
            );

        const matchesRegion = selectedRegion === 'all' || warehouse.info.region === selectedRegion;

        return matchesSearch && matchesRegion;
    });

    // Calculate total statistics
    const totalCities = warehouses.reduce((acc, w) => acc + w.info.cities.length, 0);
    const totalServiceCenters = warehouses.reduce((acc, w) =>
        acc + w.info.cities.reduce((cityAcc, city) => cityAcc + city.service_centers.length, 0), 0
    );
    const activeServiceCenters = warehouses.reduce((acc, w) =>
        acc + w.info.cities.reduce((cityAcc, city) =>
            cityAcc + city.service_centers.filter(sc => sc.status === 'active').length, 0), 0
    );
    const totalEmployees = warehouses.reduce((acc, w) =>
        acc + w.info.cities.reduce((cityAcc, city) =>
            cityAcc + city.service_centers.reduce((scAcc, sc) => scAcc + sc.employees, 0), 0), 0
    );

    const toggleWarehouseExpansion = (id) => {
        setExpandedWarehouse(expandedWarehouse === id ? null : id);
        setExpandedCity(null); // Reset city expansion when warehouse changes
    };

    const toggleCityExpansion = (cityName) => {
        setExpandedCity(expandedCity === cityName ? null : cityName);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Head>
                <title>Warehouse Management System</title>
                <meta name="description" content="Manage warehouses and service centers" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <Building className="h-8 w-8 text-blue-600" />
                        <div className="text-2xl font-bold text-gray-800">Warehouse Management</div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-600 hover:text-blue-600 transition">Sign In</button>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition">Register</button>
                    </div>
                </div>
            </header>

            {/* Statistics Cards */}
            <div className="container mx-auto px-4 py-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Warehouses</p>
                                <p className="text-2xl font-bold text-gray-800">{warehouses.length}</p>
                            </div>
                            <Building className="h-10 w-10 text-blue-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Cities</p>
                                <p className="text-2xl font-bold text-gray-800">{totalCities}</p>
                            </div>
                            <MapPin className="h-10 w-10 text-green-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Service Centers</p>
                                <p className="text-2xl font-bold text-gray-800">{activeServiceCenters}/{totalServiceCenters}</p>
                            </div>
                            <Activity className="h-10 w-10 text-purple-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Employees</p>
                                <p className="text-2xl font-bold text-gray-800">{totalEmployees}</p>
                            </div>
                            <Users className="h-10 w-10 text-orange-500" />
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="bg-white rounded-lg shadow p-4 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search warehouses, cities, or service centers..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="relative">
                                <select
                                    value={selectedRegion}
                                    onChange={(e) => setSelectedRegion(e.target.value)}
                                    className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="all">All Regions</option>
                                    {regions.map(region => (
                                        <option key={region} value={region}>{region}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 border border-gray-300 rounded-md"
                            >
                                <Filter className="h-4 w-4" />
                                <span>Filters</span>
                            </button>
                            <button className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md">
                                <Plus className="h-4 w-4" />
                                <span>Add Warehouse</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Warehouses List */}
                {loading ? (
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredWarehouses.length === 0 ? (
                            <div className="bg-white rounded-lg shadow p-8 text-center">
                                <p className="text-gray-500">No warehouses found matching your criteria.</p>
                            </div>
                        ) : (
                            filteredWarehouses.map(warehouse => (
                                <div key={warehouse.id} className="bg-white rounded-lg shadow overflow-hidden">
                                    <div className="p-4 border-b">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center space-x-3">
                                                <h3 className="text-lg font-semibold text-gray-800">{warehouse.district} Warehouse</h3>
                                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                                    {warehouse.info.region}
                                                </span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <button className="p-1 text-gray-500 hover:text-blue-600">
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button className="p-1 text-gray-500 hover:text-green-600">
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button className="p-1 text-gray-500 hover:text-red-600">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => toggleWarehouseExpansion(warehouse.id)}
                                                    className="p-1 text-gray-500 hover:text-blue-600"
                                                >
                                                    <ChevronDown className={`h-4 w-4 transform transition-transform ${expandedWarehouse === warehouse.id ? 'rotate-180' : ''}`} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {expandedWarehouse === warehouse.id && (
                                        <div className="p-4">
                                            <div className="space-y-4">
                                                {warehouse.info.cities.map((city, cityIndex) => (
                                                    <div key={cityIndex} className="border border-gray-200 rounded-lg overflow-hidden">
                                                        <div
                                                            className="p-3 bg-gray-50 flex justify-between items-center cursor-pointer"
                                                            onClick={() => toggleCityExpansion(city.city_name)}
                                                        >
                                                            <div className="flex items-center space-x-2">
                                                                <MapPin className="h-4 w-4 text-gray-500" />
                                                                <h4 className="font-medium text-gray-800">{city.city_name}</h4>
                                                                <span className="text-sm text-gray-500">
                                                                    ({city.service_centers.length} service centers)
                                                                </span>
                                                            </div>
                                                            <ChevronDown className={`h-4 w-4 text-gray-500 transform transition-transform ${expandedCity === city.city_name ? 'rotate-180' : ''}`} />
                                                        </div>

                                                        {expandedCity === city.city_name && (
                                                            <div className="p-3">
                                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                                                    {city.service_centers.map((center, centerIndex) => (
                                                                        <div key={centerIndex} className="border border-gray-200 rounded-lg p-3">
                                                                            <div className="flex justify-between items-start mb-2">
                                                                                <h5 className="font-medium text-gray-800">{center.name}</h5>
                                                                                <span className={`px-2 py-1 text-xs rounded-full ${center.status === 'active'
                                                                                    ? 'bg-green-100 text-green-800'
                                                                                    : 'bg-red-100 text-red-800'
                                                                                    }`}>
                                                                                    {center.status}
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex items-center text-sm text-gray-600">
                                                                                <Users className="h-4 w-4 mr-1" />
                                                                                {center.employees} employees
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            
        </div>
    );
}